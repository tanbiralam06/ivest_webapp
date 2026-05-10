// Central API client with automatic JWT refresh on 401

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

// Token refresh deduplication — only one refresh request in-flight at a time
let refreshPromise: Promise<boolean> | null = null

async function attemptRefresh(): Promise<boolean> {
  // Lazy import avoids circular dependency with auth store
  const { useAuthStore } = await import('@/features/auth/store')
  const { refreshToken, setTokens, logout } = useAuthStore.getState()

  if (!refreshToken) {
    logout()
    return false
  }

  try {
    const res = await fetch(`${API_BASE}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })

    if (!res.ok) {
      logout()
      return false
    }

    const data = await res.json()
    setTokens(data.accessToken, data.refreshToken)
    return true
  } catch {
    logout()
    return false
  }
}

function buildHeaders(token: string | null, extra?: HeadersInit): HeadersInit {
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(extra ?? {}),
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const { useAuthStore } = await import('@/features/auth/store')
  const accessToken = useAuthStore.getState().accessToken

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: buildHeaders(accessToken, options.headers),
  })

  if (res.status === 401) {
    if (!refreshPromise) {
      refreshPromise = attemptRefresh().finally(() => {
        refreshPromise = null
      })
    }
    const ok = await refreshPromise
    if (!ok) throw new ApiError(401, 'Session expired — please log in again')

    const newToken = useAuthStore.getState().accessToken
    const retry = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: buildHeaders(newToken, options.headers),
    })

    if (!retry.ok) {
      const err = await retry.json().catch(() => ({}))
      throw new ApiError(retry.status, err.error ?? 'Request failed', err.details)
    }
    return retry.json() as Promise<T>
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new ApiError(res.status, err.error ?? 'Request failed', err.details)
  }

  return res.json() as Promise<T>
}

export function apiUrl(path: string): string {
  return `${API_BASE}${path}`
}

import { apiUrl } from "@/lib/api"
import { useAuthStore } from "./store"
import type { LoginResponse } from "./types"

export async function login(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch(apiUrl("/api/v1/auth/login"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error ?? "Invalid email or password")
  }

  return res.json() as Promise<LoginResponse>
}

export async function logoutApi(): Promise<void> {
  const { refreshToken, accessToken } = useAuthStore.getState()
  if (!refreshToken || !accessToken) return

  await fetch(apiUrl("/api/v1/auth/logout"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({ refreshToken }),
  }).catch(() => {
    // best-effort — store is cleared regardless
  })
}

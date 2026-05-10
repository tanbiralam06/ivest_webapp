import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"

export interface ApiThread {
  id: string
  title: string
  status: "open" | "closed"
  conclusion: string | null
  createdAt: string
  updatedAt: string
  authorName: string | null
  authorId: string | null
}

export interface ApiPost {
  id: string
  body: string
  createdAt: string
  updatedAt: string
  authorId: string | null
  authorName: string | null
}

export interface ThreadsResponse {
  data: ApiThread[]
  limit: number
  offset: number
}

export interface PostsResponse {
  data: ApiPost[]
  limit: number
  offset: number
}

export function useThreads(status?: "open" | "closed") {
  const qs = status ? `?status=${status}` : ""
  return useQuery({
    queryKey: ["threads", status],
    queryFn: () => apiFetch<ThreadsResponse>(`/api/v1/discussions/threads${qs}`),
  })
}

export function useThread(id: string) {
  return useQuery({
    queryKey: ["thread", id],
    queryFn: () => apiFetch<{ thread: ApiThread }>(`/api/v1/discussions/threads/${id}`),
    select: (res) => res.thread,
    enabled: !!id,
  })
}

export function usePosts(threadId: string) {
  return useQuery({
    queryKey: ["posts", threadId],
    queryFn: () => apiFetch<PostsResponse>(`/api/v1/discussions/threads/${threadId}/posts`),
    enabled: !!threadId,
  })
}

export function useCreateThread() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (title: string) =>
      apiFetch<{ thread: ApiThread }>("/api/v1/discussions/threads", {
        method: "POST",
        body: JSON.stringify({ title }),
      }).then((res) => res.thread),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["threads"] }),
  })
}

export function useCreatePost(threadId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: string) =>
      apiFetch<{ post: ApiPost }>(`/api/v1/discussions/threads/${threadId}/posts`, {
        method: "POST",
        body: JSON.stringify({ body }),
      }).then((res) => res.post),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["posts", threadId] })
      qc.invalidateQueries({ queryKey: ["threads"] })
    },
  })
}

export function useCloseThread(threadId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (conclusion?: string) =>
      apiFetch<{ thread: ApiThread }>(`/api/v1/discussions/threads/${threadId}/close`, {
        method: "POST",
        body: JSON.stringify({ conclusion }),
      }).then((res) => res.thread),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["thread", threadId] })
      qc.invalidateQueries({ queryKey: ["threads"] })
    },
  })
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"

export interface ApiAnnouncement {
  id: string
  title: string
  body: string
  category: "general" | "academic" | "stay" | "events"
  status: "draft" | "published"
  publishedAt: string | null
  decisionId: string | null
  createdAt: string
  createdByName: string | null
}

export interface AnnouncementsResponse {
  data: ApiAnnouncement[]
  limit: number
  offset: number
}

export function useAnnouncements() {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: () => apiFetch<AnnouncementsResponse>("/api/v1/announcements"),
  })
}

export function useCreateAnnouncement() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: {
      title: string
      body: string
      category: "general" | "academic" | "stay" | "events"
      decisionId?: string
    }) =>
      apiFetch<ApiAnnouncement>("/api/v1/announcements", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["announcements"] }),
  })
}

export function usePublishAnnouncement() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch<ApiAnnouncement>(`/api/v1/announcements/${id}/publish`, {
        method: "PATCH",
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["announcements"] }),
  })
}

export function useDeleteAnnouncement() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch(`/api/v1/announcements/${id}`, { method: "DELETE" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["announcements"] }),
  })
}

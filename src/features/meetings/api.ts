import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"

export interface ApiAgendaItem {
  id: string
  meetingId: string
  body: string
  order: number
}

export interface ApiMeeting {
  id: string
  title: string
  scheduledAt: string
  status: "scheduled" | "in_progress" | "done"
  notes: string | null
  startedAt: string | null
  endedAt: string | null
  createdAt: string
  createdByName: string | null
  agendaItems?: ApiAgendaItem[]
}

export interface MeetingsResponse {
  data: ApiMeeting[]
  limit: number
  offset: number
}

export function useMeetings() {
  return useQuery({
    queryKey: ["meetings"],
    queryFn: () => apiFetch<MeetingsResponse>("/api/v1/meetings"),
  })
}

export function useMeeting(id: string) {
  return useQuery({
    queryKey: ["meeting", id],
    queryFn: () => apiFetch<ApiMeeting>(`/api/v1/meetings/${id}`),
    enabled: !!id,
  })
}

export function useCreateMeeting() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ title, scheduledAt }: { title: string; scheduledAt: string }) =>
      apiFetch<ApiMeeting>("/api/v1/meetings", {
        method: "POST",
        body: JSON.stringify({ title, scheduledAt }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["meetings"] }),
  })
}

export function useTransitionStatus(meetingId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (status: "in_progress" | "done") =>
      apiFetch<ApiMeeting>(`/api/v1/meetings/${meetingId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["meeting", meetingId] })
      qc.invalidateQueries({ queryKey: ["meetings"] })
    },
  })
}

export function useSaveNotes(meetingId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (notes: string) =>
      apiFetch(`/api/v1/meetings/${meetingId}/notes`, {
        method: "PATCH",
        body: JSON.stringify({ notes }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["meeting", meetingId] }),
  })
}

export function useAddAgendaItem(meetingId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (body: string) =>
      apiFetch<ApiAgendaItem>(`/api/v1/meetings/${meetingId}/agenda`, {
        method: "POST",
        body: JSON.stringify({ body }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["meeting", meetingId] }),
  })
}

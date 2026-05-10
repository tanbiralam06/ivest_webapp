import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"

export interface ApiDecision {
  id: string
  title: string
  body: string
  outcome: "approved" | "rejected" | "deferred"
  voteYes: number
  voteNo: number
  voteAbstain: number
  sourceType: "meeting" | "thread" | "direct"
  meetingId: string | null
  meetingTitle: string | null
  threadId: string | null
  threadTitle: string | null
  decidedAt: string
  createdAt: string
  createdByName: string | null
  isLocked: boolean
  lockedBy: string | null
  chairmanOverride: "yes" | "no" | null
}

export interface DecisionsResponse {
  data: ApiDecision[]
  limit: number
  offset: number
}

export function useDecisions(search?: string) {
  const qs = search ? `?q=${encodeURIComponent(search)}` : ""
  return useQuery({
    queryKey: ["decisions", search],
    queryFn: () => apiFetch<DecisionsResponse>(`/api/v1/decisions${qs}`),
  })
}

export function useCreateDecision() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: {
      title: string
      body: string
      outcome: "approved" | "rejected" | "deferred"
      decidedAt: string
      sourceType: "meeting" | "thread" | "direct"
      meetingId?: string
      threadId?: string
    }) =>
      apiFetch<ApiDecision>("/api/v1/decisions", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["decisions"] }),
  })
}

export function useCastVote(decisionId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (vote: "yes" | "no" | "abstain") =>
      apiFetch(`/api/v1/decisions/${decisionId}/vote`, {
        method: "POST",
        body: JSON.stringify({ vote }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["decisions"] }),
  })
}

export function useLockDecision(decisionId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () =>
      apiFetch(`/api/v1/decisions/${decisionId}/lock`, {
        method: "POST",
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["decisions"] }),
  })
}

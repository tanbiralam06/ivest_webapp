import { useQuery } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"

export interface SummaryThread {
  id: string
  title: string
  updatedAt: string
  createdAt: string
}

export interface SummaryMeeting {
  id: string
  title: string
  scheduledAt: string
  status: "scheduled" | "in_progress"
}

export interface SummaryDecision {
  id: string
  title: string
  outcome: "approved" | "rejected" | "deferred"
  decidedAt: string
}

export interface TrusteeSummary {
  openThreads: {
    count: number
    items: SummaryThread[]
  }
  upcomingMeetings: SummaryMeeting[]
  pendingDecisions: SummaryDecision[]
}

export function useTrusteeSummary() {
  return useQuery({
    queryKey: ["trustee-summary"],
    queryFn: () => apiFetch<TrusteeSummary>("/api/v1/home/summary"),
    refetchInterval: 60_000,
  })
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"

export interface ApiStayRecord {
  id: string
  studentId: string
  studentName: string | null
  studentRole: "student" | "volunteer" | null
  bedNumber: number
  checkIn: string
  checkOut: string | null
  notes: string | null
  createdAt: string
}

export interface StayResponse {
  data: ApiStayRecord[]
  limit: number
  offset: number
}

export function useStayRecords(activeOnly?: boolean) {
  const qs = activeOnly ? "?active=true" : ""
  return useQuery({
    queryKey: ["stay", activeOnly],
    queryFn: () => apiFetch<StayResponse>(`/api/v1/stay${qs}`),
  })
}

export function useCreateStay() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: { studentId: string; bedNumber: number; checkIn: string; notes?: string }) =>
      apiFetch<ApiStayRecord>("/api/v1/stay", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["stay"] }),
  })
}

export function useCheckoutStay() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, checkOut }: { id: string; checkOut: string }) =>
      apiFetch<ApiStayRecord>(`/api/v1/stay/${id}/checkout`, {
        method: "PATCH",
        body: JSON.stringify({ checkOut }),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["stay"] }),
  })
}

export interface GanttData {
  bedNumber: number
  records: { id: string; studentId: string; studentName: string | null; checkIn: string; checkOut: string | null }[]
}

export function useGanttData(from: string, to: string) {
  return useQuery({
    queryKey: ["stay-gantt", from, to],
    queryFn: () => apiFetch<GanttData[]>(`/api/v1/stay/gantt?from=${from}&to=${to}`),
    enabled: !!from && !!to,
  })
}

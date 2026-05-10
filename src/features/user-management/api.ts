import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiFetch } from "@/lib/api"
import type { Role } from "@/types"

export interface ApiUser {
  id: string
  name: string
  email: string
  role: Role
  isActive: boolean
  designation: string | null
  profession: string | null
  address: string | null
  contactNumber: string | null
  whatsappNumber: string | null
  createdAt: string
  updatedAt?: string
}

export interface UsersResponse {
  data: ApiUser[]
  limit: number
  offset: number
}

export interface CreateUserPayload {
  name: string
  email: string
  password: string
  role: "trustee" | "volunteer" | "student"
  designation?: string
  profession?: string
  address?: string
  contactNumber?: string
  whatsappNumber?: string
}

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: () => apiFetch<UsersResponse>("/api/v1/users?limit=100"),
  })
}

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateUserPayload) =>
      apiFetch<{ user: ApiUser }>("/api/v1/users", {
        method: "POST",
        body: JSON.stringify(data),
      }).then((res) => res.user),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  })
}

export function useDeactivateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch(`/api/v1/users/${id}/deactivate`, { method: "POST" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  })
}

export function useReactivateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) =>
      apiFetch(`/api/v1/users/${id}/reactivate`, { method: "POST" }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  })
}

export interface UpdateUserPayload {
  name?: string
  email?: string
  role?: "trustee" | "volunteer" | "student"
  designation?: string
  profession?: string
  address?: string
  contactNumber?: string
  whatsappNumber?: string
}

export function useUpdateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserPayload }) =>
      apiFetch<{ user: ApiUser }>(`/api/v1/users/${id}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }).then((res) => res.user),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["users"] }),
  })
}

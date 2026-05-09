"use client"

import { useAuthStore } from "@/features/auth/store"

export function useCurrentUser() {
  return useAuthStore((s) => s.user)
}

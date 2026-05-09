"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/features/auth/store"
import { isResidentRole } from "@/types"
import { StudentSidebar } from "@/components/layout/StudentSidebar"
import { TopBar } from "@/components/layout/TopBar"
import { StudentBottomNav } from "@/components/layout/StudentBottomNav"

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user)
  const router = useRouter()

  useEffect(() => {
    if (!user) { router.replace("/login"); return }
    if (!isResidentRole(user.role)) { router.replace("/home") }
  }, [user, router])

  if (!user || !isResidentRole(user.role)) return null

  return (
    <div className="flex h-screen overflow-hidden">
      <StudentSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          {children}
        </main>
        <StudentBottomNav />
      </div>
    </div>
  )
}

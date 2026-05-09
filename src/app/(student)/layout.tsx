"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/features/auth/store"
import { isResidentRole } from "@/types"
import { TopBar } from "@/components/layout/TopBar"
import { StudentBottomNav } from "@/components/layout/StudentBottomNav"

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user)
  const router = useRouter()

  useEffect(() => {
    if (!user) { router.replace("/login"); return }
    if (!isResidentRole(user.role)) { router.replace("/home") }
    // redirect from root student path

  }, [user, router])

  if (!user || !isResidentRole(user.role)) return null

  return (
    <div className="flex flex-col min-h-screen">
      <TopBar />
      <main className="flex-1 p-4 pb-20 md:pb-6 max-w-2xl mx-auto w-full">
        {children}
      </main>
      <StudentBottomNav />
    </div>
  )
}

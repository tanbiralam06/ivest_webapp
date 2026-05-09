"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthStore } from "@/features/auth/store"
import { isTrusteeRole } from "@/types"
import { TrusteeSidebar } from "@/components/layout/TrusteeSidebar"
import { TopBar } from "@/components/layout/TopBar"

export default function TrusteeLayout({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((s) => s.user)
  const router = useRouter()

  useEffect(() => {
    if (!user) { router.replace("/login"); return }
    if (!isTrusteeRole(user.role)) { router.replace("/announcements") }
  }, [user, router])

  if (!user || !isTrusteeRole(user.role)) return null

  return (
    <div className="flex h-screen overflow-hidden">
      <TrusteeSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

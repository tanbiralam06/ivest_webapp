"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Megaphone, User } from "lucide-react"
import { cn } from "@/lib/utils"

const tabs = [
  { href: "/feed", label: "Announcements", icon: Megaphone },
  { href: "/profile", label: "My Profile", icon: User },
]

export function StudentBottomNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border flex md:hidden z-50">
      {tabs.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors",
              active ? "text-primary" : "text-muted-foreground"
            )}
          >
            <Icon className="w-5 h-5" />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}

"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, MessageSquare, CalendarDays,
  CheckSquare, BedDouble, Megaphone, Users, LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { useCurrentUser } from "@/hooks/useCurrentUser"

const navItems = [
  { href: "/home", label: "Home", icon: LayoutDashboard },
  { href: "/discussions", label: "Discussions", icon: MessageSquare },
  { href: "/meetings", label: "Meetings", icon: CalendarDays },
  { href: "/decisions", label: "Decisions", icon: CheckSquare },
  { href: "/student-stay", label: "Student Stay", icon: BedDouble },
  { href: "/announcements", label: "Announcements", icon: Megaphone },
]

export function TrusteeSidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()
  const user = useCurrentUser()

  return (
    <aside className="hidden md:flex flex-col w-56 min-h-screen bg-sidebar text-sidebar-foreground shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-sidebar-border">
        <div className="w-7 h-7 rounded bg-white flex items-center justify-center">
          <span className="text-primary font-bold text-xs">IV</span>
        </div>
        <span className="font-semibold text-sidebar-primary tracking-tight">IVEST</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          )
        })}

        {user?.role === "chairman" && (
          <Link
            href="/users"
            className={cn(
              "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors mt-1",
              pathname.startsWith("/users")
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
            )}
          >
            <Users className="w-4 h-4 shrink-0" />
            Users
          </Link>
        )}
      </nav>

      {/* User footer */}
      <div className="px-3 py-3 border-t border-sidebar-border">
        <div className="flex items-center gap-2 mb-2 px-1">
          <div className="w-6 h-6 rounded-full bg-sidebar-accent flex items-center justify-center text-xs font-bold text-sidebar-accent-foreground shrink-0">
            {user?.name?.[0] ?? "?"}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-sidebar-primary truncate">{user?.name}</p>
            <p className="text-[10px] text-sidebar-foreground/50 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-3 py-1.5 rounded-md text-xs text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/40 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign out
        </button>
      </div>
    </aside>
  )
}

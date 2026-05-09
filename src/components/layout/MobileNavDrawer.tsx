"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Menu, LayoutDashboard, MessageSquare, CalendarDays,
  CheckSquare, BedDouble, Megaphone, Users, User, LogOut,
} from "lucide-react"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import { RoleBadge } from "@/components/common/RoleBadge"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { isTrusteeRole } from "@/types"
import { cn } from "@/lib/utils"

const trusteeNav = [
  { href: "/home",         label: "Home",          icon: LayoutDashboard },
  { href: "/discussions",  label: "Discussions",   icon: MessageSquare },
  { href: "/meetings",     label: "Meetings",      icon: CalendarDays },
  { href: "/decisions",    label: "Decisions",     icon: CheckSquare },
  { href: "/student-stay", label: "Student Stay",  icon: BedDouble },
  { href: "/announcements",label: "Announcements", icon: Megaphone },
]

const studentNav = [
  { href: "/feed",    label: "Announcements", icon: Megaphone },
  { href: "/profile", label: "My Profile",    icon: User },
]

export function MobileNavDrawer() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { logout } = useAuth()
  const user = useCurrentUser()

  if (!user) return null

  const navItems = isTrusteeRole(user.role) ? trusteeNav : studentNav
  const close = () => setOpen(false)

  return (
    <>
      {/* Hamburger — visible on mobile only */}
      <button
        className="md:hidden flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
      >
        <Menu className="w-5 h-5" />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="p-0 gap-0 w-64 bg-sidebar text-sidebar-foreground flex flex-col"
        >
          {/* Logo */}
          <div className="flex items-center gap-2 px-4 py-5 border-b border-sidebar-border shrink-0">
            <div className="w-7 h-7 rounded bg-white flex items-center justify-center">
              <span className="text-primary font-bold text-xs">IV</span>
            </div>
            <span className="font-semibold text-sidebar-primary tracking-tight">IVEST</span>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname.startsWith(href)
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={close}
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

            {user.role === "chairman" && (
              <Link
                href="/users"
                onClick={close}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors",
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
          <div className="px-3 py-3 border-t border-sidebar-border shrink-0">
            <div className="flex items-center gap-2 mb-2 px-1">
              <div className="w-6 h-6 rounded-full bg-sidebar-accent flex items-center justify-center text-xs font-bold text-sidebar-accent-foreground shrink-0">
                {user.name?.[0] ?? "?"}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-sidebar-primary truncate">{user.name}</p>
                <RoleBadge role={user.role} />
              </div>
            </div>
            <button
              onClick={() => { logout(); close() }}
              className="flex items-center gap-2 w-full px-3 py-1.5 rounded-md text-xs text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/40 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}

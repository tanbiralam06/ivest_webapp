"use client"

import { LogOut, Menu } from "lucide-react"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { RoleBadge } from "@/components/common/RoleBadge"
import { Button } from "@/components/ui/button"

interface TopBarProps {
  title?: string
}

export function TopBar({ title }: TopBarProps) {
  const { logout } = useAuth()
  const user = useCurrentUser()

  return (
    <header className="h-14 border-b border-border bg-card flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-3">
        {/* Mobile logo */}
        <div className="md:hidden flex items-center gap-1.5">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-[10px]">IV</span>
          </div>
          <span className="font-semibold text-sm">IVEST</span>
        </div>
        {title && <h1 className="font-semibold text-sm hidden md:block">{title}</h1>}
      </div>

      <div className="flex items-center gap-3">
        {user && (
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium leading-none">{user.name}</span>
              <span className="mt-0.5"><RoleBadge role={user.role} /></span>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm">
              {user.name[0]}
            </div>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={logout} className="text-muted-foreground hover:text-foreground md:hidden">
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    </header>
  )
}

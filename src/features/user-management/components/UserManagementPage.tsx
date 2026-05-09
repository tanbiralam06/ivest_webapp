"use client"

import { useState } from "react"
import { UserPlus, UserX, RefreshCw, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RoleBadge } from "@/components/common/RoleBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { DUMMY_USERS } from "@/lib/dummy-data"
import { User } from "@/types"
import { formatDate } from "@/lib/utils"
import { toast } from "sonner"
import { useCurrentUser } from "@/hooks/useCurrentUser"

export function UserManagementPage() {
  const currentUser = useCurrentUser()
  const [users, setUsers] = useState(DUMMY_USERS)

  if (currentUser?.role !== "chairman") {
    return <p className="text-muted-foreground">Access denied. Chairman only.</p>
  }

  function toggleActive(userId: string) {
    setUsers((prev) => prev.map((u) =>
      u.id === userId ? { ...u, isActive: !u.isActive } : u
    ))
    const user = users.find((u) => u.id === userId)
    toast.success(user?.isActive ? `${user.name} deactivated` : `${user?.name} reactivated`)
  }

  const active   = users.filter((u) => u.isActive)
  const inactive = users.filter((u) => !u.isActive)

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader
        title="User Management"
        description="Manage all user accounts"
        action={
          <Button size="sm" onClick={() => toast.info("Create user form coming soon")}>
            <UserPlus className="w-3.5 h-3.5 mr-1" />Add User
          </Button>
        }
      />

      <section className="mb-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Active · {active.length}</h2>
        <div className="space-y-2">
          {active.map((u) => <UserRow key={u.id} user={u} onToggle={toggleActive} />)}
        </div>
      </section>

      {inactive.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Deactivated · {inactive.length}</h2>
          <div className="space-y-2">
            {inactive.map((u) => <UserRow key={u.id} user={u} onToggle={toggleActive} />)}
          </div>
        </section>
      )}
    </div>
  )
}

function UserRow({ user, onToggle }: { user: User; onToggle: (id: string) => void }) {
  return (
    <Card className={!user.isActive ? "opacity-60" : ""}>
      <CardContent className="py-3 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm shrink-0">
            {user.name[0]}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-medium text-sm truncate">{user.name}</p>
              <RoleBadge role={user.role} />
              {!user.isActive && <span className="text-[10px] font-semibold text-destructive uppercase">Deactivated</span>}
            </div>
            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          {user.role !== "chairman" && (
            <Button
              size="sm"
              variant="ghost"
              className={`h-7 text-xs ${user.isActive ? "text-destructive hover:text-destructive" : "text-green-600 hover:text-green-700"}`}
              onClick={() => onToggle(user.id)}
            >
              {user.isActive ? (
                <><UserX className="w-3.5 h-3.5 mr-1" />Deactivate</>
              ) : (
                <><RefreshCw className="w-3.5 h-3.5 mr-1" />Reactivate</>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { UserPlus, UserX, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RoleBadge } from "@/components/common/RoleBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { DUMMY_USERS } from "@/lib/dummy-data"
import { User } from "@/types"
import { toast } from "sonner"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { cn } from "@/lib/utils"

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

  const trustees = users.filter((u) => u.role === "chairman" || u.role === "trustee")
  const students  = users.filter((u) => u.role === "student"  || u.role === "volunteer")

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="User Management"
        description="Manage all user accounts"
        action={
          <Button size="sm" onClick={() => toast.info("Create user form coming soon")}>
            <UserPlus className="w-3.5 h-3.5 mr-1" />Add User
          </Button>
        }
      />

      <Tabs defaultValue="trustees">
        <TabsList className="mb-6">
          <TabsTrigger value="trustees">
            Trustees
            <span className="ml-1.5 text-[11px] font-semibold text-muted-foreground">({trustees.length})</span>
          </TabsTrigger>
          <TabsTrigger value="students">
            Students &amp; Volunteers
            <span className="ml-1.5 text-[11px] font-semibold text-muted-foreground">({students.length})</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="trustees">
          <UserTable users={trustees} onToggle={toggleActive} />
        </TabsContent>

        <TabsContent value="students">
          <UserTable users={students} onToggle={toggleActive} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function UserTable({ users, onToggle }: { users: User[]; onToggle: (id: string) => void }) {
  const active   = users.filter((u) => u.isActive)
  const inactive = users.filter((u) => !u.isActive)

  return (
    <div className="space-y-8">
      <TableSection title="Active" count={active.length} users={active} labelColor="text-primary" onToggle={onToggle} />
      {inactive.length > 0 && (
        <TableSection title="Deactivated" count={inactive.length} users={inactive} labelColor="text-muted-foreground" onToggle={onToggle} />
      )}
    </div>
  )
}

function TableSection({
  title, count, users, labelColor, onToggle,
}: {
  title: string
  count: number
  users: User[]
  labelColor: string
  onToggle: (id: string) => void
}) {
  return (
    <section>
      <h2 className={cn("text-xs font-semibold uppercase tracking-wider mb-3", labelColor)}>
        {title} · {count}
      </h2>
      <div className="rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Name</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Email</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Role</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className={cn(
                  "border-b border-border last:border-0 transition-colors hover:bg-muted/30",
                  !user.isActive && "opacity-60"
                )}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs shrink-0">
                      {user.name[0]}
                    </div>
                    <span className="font-medium">{user.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                <td className="px-4 py-3">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-4 py-3">
                  {user.isActive ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500" />Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive" />Deactivated
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  {user.role !== "chairman" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className={cn("h-7 text-xs", user.isActive
                        ? "text-destructive hover:text-destructive hover:bg-destructive/10"
                        : "text-green-600 hover:text-green-700 hover:bg-green-50"
                      )}
                      onClick={() => onToggle(user.id)}
                    >
                      {user.isActive ? (
                        <><UserX className="w-3.5 h-3.5 mr-1" />Deactivate</>
                      ) : (
                        <><RefreshCw className="w-3.5 h-3.5 mr-1" />Reactivate</>
                      )}
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

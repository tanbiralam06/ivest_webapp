"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  UserPlus, UserX, RefreshCw, MoreVertical, Eye,
  Phone, MapPin, Briefcase, BadgeCheck, Mail, Pencil, X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog"
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { RoleBadge } from "@/components/common/RoleBadge"
import { PageHeader } from "@/components/common/PageHeader"
import {
  useUsers, useCreateUser, useUpdateUser, useDeactivateUser, useReactivateUser,
  type ApiUser, type CreateUserPayload, type UpdateUserPayload,
} from "../api"
import { toast } from "sonner"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { cn } from "@/lib/utils"

// ─── Add Trustee Dialog ───────────────────────────────────────────────────────

const EMPTY_FORM: Omit<CreateUserPayload, "role"> & { confirmPassword: string } = {
  name: "", email: "", password: "", confirmPassword: "",
  designation: "", profession: "", address: "",
  contactNumber: "", whatsappNumber: "",
}

function AddTrusteeDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const createUser = useCreateUser()
  const [form, setForm] = useState(EMPTY_FORM)

  function reset() { setForm(EMPTY_FORM) }
  function set<K extends keyof typeof EMPTY_FORM>(key: K, val: string) {
    setForm((p) => ({ ...p, [key]: val }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match"); return
    }
    const { confirmPassword, ...payload } = form
    try {
      await createUser.mutateAsync({
        ...payload,
        role: "trustee",
        designation: payload.designation || undefined,
        profession: payload.profession || undefined,
        address: payload.address || undefined,
        contactNumber: payload.contactNumber || undefined,
        whatsappNumber: payload.whatsappNumber || undefined,
      })
      toast.success("Trustee added successfully")
      reset()
      onOpenChange(false)
    } catch {
      toast.error("Failed to add trustee")
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) reset() }}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Trustee</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 pt-1">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Account</p>
            <div className="space-y-2">
              <Label htmlFor="t-name">Full name <span className="text-destructive">*</span></Label>
              <Input id="t-name" placeholder="e.g. Arifa Begum"
                value={form.name} onChange={(e) => set("name", e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="t-email">Email <span className="text-destructive">*</span></Label>
              <Input id="t-email" type="email" placeholder="trustee@ivest.com"
                value={form.email} onChange={(e) => set("email", e.target.value)} required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="t-pw">Password <span className="text-destructive">*</span></Label>
                <Input id="t-pw" type="password" placeholder="Min. 8 characters"
                  value={form.password} onChange={(e) => set("password", e.target.value)}
                  minLength={8} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="t-cpw">Confirm password <span className="text-destructive">*</span></Label>
                <Input id="t-cpw" type="password" placeholder="Repeat password"
                  value={form.confirmPassword} onChange={(e) => set("confirmPassword", e.target.value)}
                  required />
              </div>
            </div>
          </div>

          <div className="border-t" />

          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Profile</p>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="t-desig">Designation</Label>
                <div className="relative">
                  <BadgeCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="t-desig" placeholder="e.g. Secretary"
                    value={form.designation} onChange={(e) => set("designation", e.target.value)}
                    className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="t-prof">Profession</Label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="t-prof" placeholder="e.g. Engineer"
                    value={form.profession} onChange={(e) => set("profession", e.target.value)}
                    className="pl-9" />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="t-addr">Address</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Textarea id="t-addr" placeholder="Street, City, Country"
                  value={form.address} onChange={(e) => set("address", e.target.value)}
                  rows={2} className="pl-9 resize-none" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="t-phone">Contact number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="t-phone" type="tel" placeholder="+880 1xxx xxxxxx"
                    value={form.contactNumber} onChange={(e) => set("contactNumber", e.target.value)}
                    className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="t-wa">WhatsApp number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="t-wa" type="tel" placeholder="+880 1xxx xxxxxx"
                    value={form.whatsappNumber} onChange={(e) => set("whatsappNumber", e.target.value)}
                    className="pl-9" />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button type="button" variant="ghost" onClick={() => { onOpenChange(false); reset() }}>Cancel</Button>
            <Button type="submit" disabled={createUser.isPending}>
              {createUser.isPending ? "Adding..." : "Add Trustee"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// ─── View / Edit Dialog ───────────────────────────────────────────────────────

function ViewEditDialog({ user, onClose }: { user: ApiUser; onClose: () => void }) {
  const updateUser = useUpdateUser()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState<UpdateUserPayload>({
    name: user.name,
    email: user.email,
    designation: user.designation ?? "",
    profession: user.profession ?? "",
    address: user.address ?? "",
    contactNumber: user.contactNumber ?? "",
    whatsappNumber: user.whatsappNumber ?? "",
  })

  function field<K extends keyof UpdateUserPayload>(key: K, val: string) {
    setForm((p) => ({ ...p, [key]: val }))
  }

  async function handleSave() {
    try {
      await updateUser.mutateAsync({
        id: user.id,
        data: {
          name: form.name || undefined,
          email: form.email || undefined,
          designation: form.designation || undefined,
          profession: form.profession || undefined,
          address: form.address || undefined,
          contactNumber: form.contactNumber || undefined,
          whatsappNumber: form.whatsappNumber || undefined,
        },
      })
      toast.success("Profile updated")
      setEditing(false)
    } catch {
      toast.error("Failed to update profile")
    }
  }

  const avatar = user.name[0].toUpperCase()

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>{editing ? "Edit Profile" : "User Profile"}</DialogTitle>
            {!editing && (
              <Button size="sm" variant="outline" className="h-7 text-xs mr-6" onClick={() => setEditing(true)}>
                <Pencil className="w-3 h-3 mr-1" />Edit
              </Button>
            )}
          </div>
        </DialogHeader>

        {!editing ? (
          /* ── View mode ─────────────────────────────────────── */
          <div className="space-y-5 pt-1">
            {/* Avatar + name */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl shrink-0">
                {avatar}
              </div>
              <div>
                <p className="font-semibold text-base">{user.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <RoleBadge role={user.role} />
                  {user.isActive
                    ? <span className="text-xs text-green-700 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />Active</span>
                    : <span className="text-xs text-destructive font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-destructive inline-block" />Deactivated</span>}
                </div>
              </div>
            </div>

            <div className="border-t" />

            {/* Info rows */}
            <div className="space-y-3 text-sm">
              <InfoRow icon={<Mail className="w-4 h-4" />} label="Email" value={user.email} />
              {user.designation && <InfoRow icon={<BadgeCheck className="w-4 h-4" />} label="Designation" value={user.designation} />}
              {user.profession && <InfoRow icon={<Briefcase className="w-4 h-4" />} label="Profession" value={user.profession} />}
              {user.address && <InfoRow icon={<MapPin className="w-4 h-4" />} label="Address" value={user.address} />}
              {user.contactNumber && <InfoRow icon={<Phone className="w-4 h-4" />} label="Contact" value={user.contactNumber} />}
              {user.whatsappNumber && <InfoRow icon={<Phone className="w-4 h-4" />} label="WhatsApp" value={user.whatsappNumber} />}
              {!user.designation && !user.profession && !user.address && !user.contactNumber && (
                <p className="text-muted-foreground text-xs">No profile details added yet.</p>
              )}
            </div>

            <div className="text-xs text-muted-foreground border-t pt-3">
              Joined {new Date(user.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </div>
          </div>
        ) : (
          /* ── Edit mode ─────────────────────────────────────── */
          <div className="space-y-4 pt-1">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Account</p>
              <div className="space-y-2">
                <Label>Full name</Label>
                <Input value={form.name} onChange={(e) => field("name", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={form.email} onChange={(e) => field("email", e.target.value)} />
              </div>
            </div>

            <div className="border-t" />

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Profile</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Designation</Label>
                  <div className="relative">
                    <BadgeCheck className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input value={form.designation} onChange={(e) => field("designation", e.target.value)} className="pl-9" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Profession</Label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input value={form.profession} onChange={(e) => field("profession", e.target.value)} className="pl-9" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Textarea value={form.address} onChange={(e) => field("address", e.target.value)} rows={2} className="pl-9 resize-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Contact number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input type="tel" value={form.contactNumber} onChange={(e) => field("contactNumber", e.target.value)} className="pl-9" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>WhatsApp number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input type="tel" value={form.whatsappNumber} onChange={(e) => field("whatsappNumber", e.target.value)} className="pl-9" />
                  </div>
                </div>
              </div>
            </div>

            <DialogFooter className="pt-2">
              <Button type="button" variant="ghost" onClick={() => setEditing(false)}>
                <X className="w-3.5 h-3.5 mr-1" />Cancel
              </Button>
              <Button onClick={handleSave} disabled={updateUser.isPending}>
                {updateUser.isPending ? "Saving..." : "Save changes"}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-muted-foreground mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────

export function UserManagementPage() {
  const router = useRouter()
  const currentUser = useCurrentUser()
  const { data, isLoading } = useUsers()
  const deactivate = useDeactivateUser()
  const reactivate = useReactivateUser()
  const [addTrusteeOpen, setAddTrusteeOpen] = useState(false)
  const [viewUser, setViewUser] = useState<ApiUser | null>(null)
  const [activeTab, setActiveTab] = useState("trustees")
  const users = data?.data ?? []

  if (currentUser?.role !== "chairman") {
    return <p className="text-muted-foreground">Access denied. Chairman only.</p>
  }

  async function toggleActive(user: ApiUser) {
    try {
      if (user.isActive) {
        await deactivate.mutateAsync(user.id)
        toast.success(`${user.name} deactivated`)
      } else {
        await reactivate.mutateAsync(user.id)
        toast.success(`${user.name} reactivated`)
      }
    } catch {
      toast.error("Failed to update user")
    }
  }

  const trustees = users.filter((u) => u.role === "chairman" || u.role === "trustee")
  const students  = users.filter((u) => u.role === "student"  || u.role === "volunteer")

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="User Management"
        description="Manage all user accounts"
        action={
          activeTab === "trustees" ? (
            <Button size="sm" onClick={() => setAddTrusteeOpen(true)}>
              <UserPlus className="w-3.5 h-3.5 mr-1" />Add Trustee
            </Button>
          ) : (
            <Button size="sm" onClick={() => router.push("/users/add-student")}>
              <UserPlus className="w-3.5 h-3.5 mr-1" />Add Student
            </Button>
          )
        }
      />
      <AddTrusteeDialog open={addTrusteeOpen} onOpenChange={setAddTrusteeOpen} />
      {viewUser && <ViewEditDialog user={viewUser} onClose={() => setViewUser(null)} />}

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-16 rounded-xl" />)}
        </div>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab}>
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
            <UserTable users={trustees} onToggle={toggleActive} onView={setViewUser} busy={deactivate.isPending || reactivate.isPending} />
          </TabsContent>
          <TabsContent value="students">
            <UserTable users={students} onToggle={toggleActive} onView={setViewUser} busy={deactivate.isPending || reactivate.isPending} />
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}

// ─── Table / Cards ────────────────────────────────────────────────────────────

function UserTable({ users, onToggle, onView, busy }: {
  users: ApiUser[]; onToggle: (u: ApiUser) => void
  onView: (u: ApiUser) => void; busy: boolean
}) {
  const active   = users.filter((u) => u.isActive)
  const inactive = users.filter((u) => !u.isActive)
  return (
    <div className="space-y-8">
      <UserSection title="Active" count={active.length} users={active} labelColor="text-primary" onToggle={onToggle} onView={onView} busy={busy} />
      {inactive.length > 0 && (
        <UserSection title="Deactivated" count={inactive.length} users={inactive} labelColor="text-muted-foreground" onToggle={onToggle} onView={onView} busy={busy} />
      )}
    </div>
  )
}

function UserActions({ user, onToggle, onView, busy }: {
  user: ApiUser; onToggle: (u: ApiUser) => void
  onView: (u: ApiUser) => void; busy: boolean
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="inline-flex items-center justify-center w-7 h-7 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
        aria-label="User actions"
      >
        <MoreVertical className="w-4 h-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" side="bottom">
        <DropdownMenuItem onClick={() => onView(user)}>
          <Eye className="w-4 h-4" />View
        </DropdownMenuItem>
        {user.role !== "chairman" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant={user.isActive ? "destructive" : "default"}
              onClick={() => onToggle(user)}
              disabled={busy}
            >
              {user.isActive
                ? <><UserX className="w-4 h-4" />Deactivate</>
                : <><RefreshCw className="w-4 h-4" />Reactivate</>}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function UserSection({ title, count, users, labelColor, onToggle, onView, busy }: {
  title: string; count: number; users: ApiUser[]; labelColor: string
  onToggle: (u: ApiUser) => void; onView: (u: ApiUser) => void; busy: boolean
}) {
  return (
    <section>
      <h2 className={cn("text-xs font-semibold uppercase tracking-wider mb-3", labelColor)}>
        {title} - {count}
      </h2>
      {/* Mobile cards */}
      <div className="md:hidden space-y-2">
        {users.map((user) => (
          <div key={user.id} className={cn(
            "rounded-xl border border-border bg-card px-4 py-3 flex items-start justify-between gap-3",
            !user.isActive && "opacity-60"
          )}>
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm shrink-0 mt-0.5">
                {user.name[0]}
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm">{user.name}</span>
                  <RoleBadge role={user.role} />
                </div>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                {user.designation && <p className="text-xs text-muted-foreground">{user.designation}</p>}
                {user.contactNumber && (
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Phone className="w-3 h-3" />{user.contactNumber}
                  </p>
                )}
                <div className="pt-0.5">
                  {user.isActive
                    ? <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700"><span className="w-1.5 h-1.5 rounded-full bg-green-500" />Active</span>
                    : <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive"><span className="w-1.5 h-1.5 rounded-full bg-destructive" />Deactivated</span>}
                </div>
              </div>
            </div>
            <UserActions user={user} onToggle={onToggle} onView={onView} busy={busy} />
          </div>
        ))}
      </div>
      {/* Desktop table */}
      <div className="hidden md:block rounded-xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Name</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Email</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Role / Designation</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Contact</th>
              <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Status</th>
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className={cn(
                  "border-b border-border last:border-0 transition-colors hover:bg-muted/30 cursor-pointer",
                  !user.isActive && "opacity-60"
                )}
                onClick={() => onView(user)}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs shrink-0">
                      {user.name[0]}
                    </div>
                    <div>
                      <p className="font-medium leading-tight">{user.name}</p>
                      {user.profession && <p className="text-xs text-muted-foreground">{user.profession}</p>}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                <td className="px-4 py-3">
                  <RoleBadge role={user.role} />
                  {user.designation && <p className="text-xs text-muted-foreground mt-0.5">{user.designation}</p>}
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs">
                  {user.contactNumber && (
                    <p className="flex items-center gap-1"><Phone className="w-3 h-3" />{user.contactNumber}</p>
                  )}
                  {user.whatsappNumber && user.whatsappNumber !== user.contactNumber && (
                    <p className="flex items-center gap-1 text-green-700"><Phone className="w-3 h-3" />WA: {user.whatsappNumber}</p>
                  )}
                </td>
                <td className="px-4 py-3">
                  {user.isActive
                    ? <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700"><span className="w-1.5 h-1.5 rounded-full bg-green-500" />Active</span>
                    : <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive"><span className="w-1.5 h-1.5 rounded-full bg-destructive" />Deactivated</span>}
                </td>
                <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                  <UserActions user={user} onToggle={onToggle} onView={onView} busy={busy} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

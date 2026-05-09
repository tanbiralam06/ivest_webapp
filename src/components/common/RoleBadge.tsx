import { cn } from "@/lib/utils"
import { Role } from "@/types"

const config: Record<Role, { label: string; className: string }> = {
  chairman: { label: "Chairman", className: "bg-violet-100 text-violet-700" },
  trustee:  { label: "Trustee",  className: "bg-blue-100 text-blue-700" },
  volunteer:{ label: "Volunteer",className: "bg-cyan-100 text-cyan-700" },
  student:  { label: "Student",  className: "bg-neutral-100 text-neutral-600" },
}

export function RoleBadge({ role }: { role: Role }) {
  const { label, className } = config[role]
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", className)}>
      {label}
    </span>
  )
}

import { cn } from "@/lib/utils"

type Outcome = "approved" | "rejected" | "deferred"

const config: Record<Outcome, { label: string; className: string }> = {
  approved: { label: "Approved", className: "bg-green-100 text-green-700" },
  rejected: { label: "Rejected", className: "bg-red-100 text-red-700" },
  deferred: { label: "Deferred", className: "bg-amber-100 text-amber-700" },
}

export function OutcomeBadge({ outcome }: { outcome: Outcome }) {
  const { label, className } = config[outcome]
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", className)}>
      {label}
    </span>
  )
}

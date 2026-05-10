import { cn } from "@/lib/utils"

type Status = "open" | "closed" | "scheduled" | "in_progress" | "done" | "draft" | "published"

const config: Record<Status, { label: string; className: string }> = {
  open:        { label: "Open",        className: "bg-blue-100 text-blue-700" },
  closed:      { label: "Closed",      className: "bg-neutral-100 text-neutral-500" },
  scheduled:   { label: "Upcoming",    className: "bg-blue-100 text-blue-700" },
  in_progress: { label: "In Progress", className: "bg-amber-100 text-amber-700" },
  done:        { label: "Done",        className: "bg-green-100 text-green-700" },
  draft:       { label: "Draft",       className: "bg-neutral-100 text-neutral-500" },
  published:   { label: "Published",   className: "bg-green-100 text-green-700" },
}

export function StatusBadge({ status }: { status: Status | string }) {
  const item = config[status as Status] || { label: status, className: "bg-neutral-100 text-neutral-500" }
  const { label, className } = item
  return (
    <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", className)}>
      {label}
    </span>
  )
}

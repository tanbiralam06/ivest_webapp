"use client"

import Link from "next/link"
import { MessageSquare, CalendarDays, CheckSquare, Plus } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/common/StatusBadge"
import { RelativeTime } from "@/components/common/RelativeTime"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { DUMMY_THREADS, DUMMY_MEETINGS, DUMMY_DECISIONS } from "@/lib/dummy-data"
import { cn } from "@/lib/utils"

const slices = [
  {
    label: "Overdue",
    className: "text-destructive",
    threads: [] as typeof DUMMY_THREADS,
    meetings: [] as typeof DUMMY_MEETINGS,
  },
  {
    label: "Today",
    className: "text-amber-600",
    threads: DUMMY_THREADS.filter((t) => t.status === "open").slice(0, 2),
    meetings: [],
  },
  {
    label: "Upcoming",
    className: "text-primary",
    threads: [],
    meetings: DUMMY_MEETINGS.filter((m) => m.status === "scheduled"),
  },
  {
    label: "Recently Closed",
    className: "text-muted-foreground",
    threads: DUMMY_THREADS.filter((t) => t.status === "closed"),
    meetings: DUMMY_MEETINGS.filter((m) => m.status === "done").slice(0, 2),
  },
]

export function TrusteeHomePage() {
  const user = useCurrentUser()
  const pendingDecisions = DUMMY_DECISIONS.filter((d) => !d.isLocked)

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold">Good morning, {user?.name?.split(" ")[0]} 👋</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Here's what needs your attention today.</p>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2 flex-wrap">
        <Link href="/discussions" className={cn(buttonVariants({ size: "sm" }))}>
          <Plus className="w-3.5 h-3.5 mr-1" />New Thread
        </Link>
        <Link href="/meetings" className={cn(buttonVariants({ size: "sm", variant: "outline" }))}>
          <Plus className="w-3.5 h-3.5 mr-1" />New Meeting
        </Link>
        <Link href="/announcements" className={cn(buttonVariants({ size: "sm", variant: "outline" }))}>
          <Plus className="w-3.5 h-3.5 mr-1" />New Announcement
        </Link>
      </div>

      {/* Pending Decisions Banner */}
      {pendingDecisions.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="py-3 px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="text-sm text-amber-800">
                <span className="font-semibold">{pendingDecisions.length}</span> decision{pendingDecisions.length > 1 ? "s" : ""} pending review
              </span>
            </div>
            <Link href="/decisions" className={cn(buttonVariants({ size: "sm", variant: "ghost" }), "text-amber-700 hover:text-amber-900 h-7 text-xs")}>
              View →
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Time slices */}
      {slices.map((slice) => {
        const items = [
          ...slice.threads.map((t) => ({ type: "thread" as const, item: t })),
          ...slice.meetings.map((m) => ({ type: "meeting" as const, item: m })),
        ]
        return (
          <section key={slice.label}>
            <h2 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${slice.className}`}>
              {slice.label}
            </h2>
            {items.length === 0 ? (
              <p className="text-sm text-muted-foreground py-2">Nothing here</p>
            ) : (
              <div className="space-y-2">
                {items.map(({ type, item }) => (
                  <AgendaCard key={item.id} type={type} item={item} />
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

function AgendaCard({ type, item }: { type: "thread" | "meeting"; item: any }) {
  const Icon = type === "thread" ? MessageSquare : CalendarDays
  const href = type === "thread" ? `/discussions/${item.id}` : `/meetings/${item.id}`
  const label = type === "thread" ? "Open Thread" : "View Agenda"

  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="py-3 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-7 h-7 rounded-md bg-muted flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{item.title}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <StatusBadge status={item.status} />
              <RelativeTime date={item.updatedAt || item.scheduledAt} />
            </div>
          </div>
        </div>
        <Link href={href} className={cn(buttonVariants({ size: "sm", variant: "outline" }), "shrink-0 h-7 text-xs")}>
          {label}
        </Link>
      </CardContent>
    </Card>
  )
}

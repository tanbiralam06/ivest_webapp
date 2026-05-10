"use client"

import Link from "next/link"
import { MessageSquare, CalendarDays, CheckSquare, Plus } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/common/StatusBadge"

type Status = "open" | "closed" | "scheduled" | "in_progress" | "done" | "draft" | "published"
import { RelativeTime } from "@/components/common/RelativeTime"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { useTrusteeSummary } from "../api"
import { cn } from "@/lib/utils"

export function TrusteeHomePage() {
  const user = useCurrentUser()
  const { data: summary, isLoading } = useTrusteeSummary()

  if (isLoading || !summary) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <div className="h-6 w-48 bg-muted animate-pulse rounded" />
        <div className="h-4 w-64 bg-muted animate-pulse rounded" />
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted animate-pulse rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  const { openThreads, upcomingMeetings, pendingDecisions } = summary

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold">Good morning, {user?.name?.split(" ")[0]} 👋</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Here&apos;s what needs your attention today.</p>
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

      {/* Open Threads */}
      {openThreads.count > 0 && (
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-2 text-amber-600">
            Open Threads · {openThreads.count}
          </h2>
          <div className="space-y-2">
            {openThreads.items.map((t) => (
              <AgendaCard key={t.id} type="thread" id={t.id} title={t.title} time={t.updatedAt} />
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Meetings */}
      {upcomingMeetings.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wider mb-2 text-primary">
            Upcoming Meetings
          </h2>
          <div className="space-y-2">
            {upcomingMeetings.map((m) => (
              <AgendaCard key={m.id} type="meeting" id={m.id} title={m.title} time={m.scheduledAt} status={m.status} />
            ))}
          </div>
        </section>
      )}

      {openThreads.count === 0 && upcomingMeetings.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-8">
          All clear — no open threads or upcoming meetings.
        </p>
      )}
    </div>
  )
}

function AgendaCard({
  type, id, title, time, status,
}: {
  type: "thread" | "meeting"
  id: string
  title: string
  time: string
  status?: Status
}) {
  const Icon = type === "thread" ? MessageSquare : CalendarDays
  const href = type === "thread" ? `/discussions/${id}` : `/meetings/${id}`
  const label = type === "thread" ? "Open Thread" : "View Agenda"

  return (
    <Card className="hover:shadow-sm transition-shadow">
      <CardContent className="py-3 px-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-7 h-7 rounded-md bg-muted flex items-center justify-center shrink-0">
            <Icon className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{title}</p>
            <div className="flex items-center gap-2 mt-0.5">
              {status && <StatusBadge status={status} />}
              <RelativeTime date={time} />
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

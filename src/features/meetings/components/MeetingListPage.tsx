"use client"

import Link from "next/link"
import { CalendarDays, FileText, CheckSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/common/StatusBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { EmptyState } from "@/components/common/EmptyState"
import { formatDateTime } from "@/lib/utils"
import { useMeetings, type ApiMeeting } from "../api"

export function MeetingListPage() {
  const { data, isLoading } = useMeetings()
  const meetings = data?.data ?? []
  const upcoming = meetings.filter((m) => m.status !== "done")
  const past = meetings.filter((m) => m.status === "done")

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader
        title="Meetings"
        description="Schedule, run, and recap trustee meetings"
      />

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      ) : (
        <>
          <section className="mb-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
              Upcoming · {upcoming.length}
            </h2>
            {upcoming.length === 0 ? (
              <EmptyState icon={CalendarDays} title="No upcoming meetings" />
            ) : (
              <div className="space-y-3">
                {upcoming.map((m) => <MeetingRow key={m.id} meeting={m} />)}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Past · {past.length}
            </h2>
            <div className="space-y-3">
              {past.map((m) => <MeetingRow key={m.id} meeting={m} />)}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function MeetingRow({ meeting }: { meeting: ApiMeeting }) {
  return (
    <Link href={`/meetings/${meeting.id}`} className="block">
      <Card className="hover:shadow-sm hover:border-primary/30 transition-all cursor-pointer">
        <CardContent className="py-3 px-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm truncate mb-1">{meeting.title}</p>
              <p className="text-xs text-muted-foreground">{formatDateTime(meeting.scheduledAt)}</p>
              <div className="flex items-center gap-3 mt-1.5">
                {meeting.notes && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <FileText className="w-3 h-3" />Notes
                  </span>
                )}
              </div>
            </div>
            <StatusBadge status={meeting.status} />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

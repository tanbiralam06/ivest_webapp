"use client"

import Link from "next/link"
import { CalendarDays, FileText, CheckSquare, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/common/StatusBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { EmptyState } from "@/components/common/EmptyState"
import { formatDateTime } from "@/lib/utils"
import { DUMMY_MEETINGS } from "@/lib/dummy-data"
import { Meeting } from "@/types"

export function MeetingListPage() {
  const upcoming = DUMMY_MEETINGS.filter((m) => m.status !== "done")
  const past = DUMMY_MEETINGS.filter((m) => m.status === "done")

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader
        title="Meetings"
        description="Schedule, run, and recap trustee meetings"
        action={
          <Button size="sm">
            <Plus className="w-3.5 h-3.5 mr-1" />New Meeting
          </Button>
        }
      />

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
    </div>
  )
}

function MeetingRow({ meeting }: { meeting: Meeting }) {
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
                {meeting.decisionCount > 0 && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <CheckSquare className="w-3 h-3" />{meeting.decisionCount} decision{meeting.decisionCount > 1 ? "s" : ""}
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

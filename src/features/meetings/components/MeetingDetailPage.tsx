"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, CheckSquare, Play, Square } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { StatusBadge } from "@/components/common/StatusBadge"
import { DUMMY_MEETINGS, DUMMY_DECISIONS } from "@/lib/dummy-data"
import { formatDateTime } from "@/lib/utils"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function MeetingDetailPage({ meetingId }: { meetingId: string }) {
  const meeting = DUMMY_MEETINGS.find((m) => m.id === meetingId)
  const [notes, setNotes] = useState(meeting?.notes ?? "")
  const linkedDecisions = DUMMY_DECISIONS.filter((d) => d.meetingId === meetingId)

  if (!meeting) return <p className="text-muted-foreground">Meeting not found.</p>

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <Link href="/meetings" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-2 -ml-1 text-muted-foreground")}>
          <ArrowLeft className="w-3.5 h-3.5 mr-1" />Meetings
        </Link>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-lg font-bold">{meeting.title}</h1>
          <StatusBadge status={meeting.status} />
        </div>
        <p className="text-xs text-muted-foreground mt-1">{formatDateTime(meeting.scheduledAt)} · By {meeting.createdByName}</p>
      </div>

      {meeting.status === "scheduled" && (
        <Button size="sm" onClick={() => toast.success("Meeting started (demo)")}>
          <Play className="w-3.5 h-3.5 mr-1" />Start Meeting
        </Button>
      )}
      {meeting.status === "in_progress" && (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => toast.success("Meeting ended (demo)")}>
            <Square className="w-3.5 h-3.5 mr-1" />End Meeting
          </Button>
          <Button size="sm" onClick={() => toast.success("Decision form coming soon")}>
            <CheckSquare className="w-3.5 h-3.5 mr-1" />Log Decision
          </Button>
        </div>
      )}

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Agenda</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {meeting.agendaItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">No agenda items.</p>
          ) : (
            <ol className="space-y-1.5">
              {meeting.agendaItems.map((item) => (
                <li key={item.id} className="flex items-start gap-2 text-sm">
                  <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0 mt-0.5">
                    {item.order}
                  </span>
                  {item.body}
                </li>
              ))}
            </ol>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Notes</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {meeting.status === "done" ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {notes || <span className="text-muted-foreground italic">No notes recorded.</span>}
            </p>
          ) : (
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Start taking notes…"
              className="resize-none text-sm min-h-[120px]"
              disabled={meeting.status !== "in_progress"}
            />
          )}
        </CardContent>
      </Card>

      {linkedDecisions.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Decisions from this Meeting</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            {linkedDecisions.map((d) => (
              <div key={d.id} className="flex items-center justify-between p-2 rounded-md bg-muted">
                <p className="text-sm font-medium">{d.title}</p>
                <Link href="/decisions" className="text-xs text-primary hover:underline">View</Link>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

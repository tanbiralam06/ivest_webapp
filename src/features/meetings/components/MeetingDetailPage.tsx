"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Play, Square } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/common/StatusBadge"
import { useMeeting, useTransitionStatus, useSaveNotes } from "../api"
import { formatDateTime } from "@/lib/utils"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function MeetingDetailPage({ meetingId }: { meetingId: string }) {
  const { data: meeting, isLoading } = useMeeting(meetingId)
  const transition = useTransitionStatus(meetingId)
  const saveNotes = useSaveNotes(meetingId)
  const [notes, setNotes] = useState<string | null>(null)

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-32 rounded-xl" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    )
  }

  if (!meeting) return <p className="text-muted-foreground">Meeting not found.</p>

  const displayNotes = notes ?? meeting.notes ?? ""

  async function handleTransition(status: "in_progress" | "done") {
    try {
      await transition.mutateAsync(status)
      toast.success(status === "in_progress" ? "Meeting started" : "Meeting ended")
    } catch {
      toast.error("Failed to update meeting status")
    }
  }

  async function handleSaveNotes() {
    try {
      await saveNotes.mutateAsync(displayNotes)
      toast.success("Notes saved")
    } catch {
      toast.error("Failed to save notes")
    }
  }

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
        <p className="text-xs text-muted-foreground mt-1">
          {formatDateTime(meeting.scheduledAt)} · By {meeting.createdByName ?? "Unknown"}
        </p>
      </div>

      {meeting.status === "scheduled" && (
        <Button size="sm" onClick={() => handleTransition("in_progress")} disabled={transition.isPending}>
          <Play className="w-3.5 h-3.5 mr-1" />Start Meeting
        </Button>
      )}
      {meeting.status === "in_progress" && (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => handleTransition("done")} disabled={transition.isPending}>
            <Square className="w-3.5 h-3.5 mr-1" />End Meeting
          </Button>
        </div>
      )}

      {(meeting.agendaItems?.length ?? 0) > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Agenda</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <ol className="space-y-1.5">
              {meeting.agendaItems!.map((item) => (
                <li key={item.id} className="flex items-start gap-2 text-sm">
                  <span className="w-5 h-5 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0 mt-0.5">
                    {item.order + 1}
                  </span>
                  {item.body}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Notes</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {meeting.status === "done" ? (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {displayNotes || <span className="text-muted-foreground italic">No notes recorded.</span>}
            </p>
          ) : (
            <div className="space-y-2">
              <Textarea
                value={displayNotes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Start taking notes…"
                className="resize-none text-sm min-h-[120px]"
                disabled={meeting.status !== "in_progress"}
              />
              {meeting.status === "in_progress" && (
                <Button size="sm" variant="outline" onClick={handleSaveNotes} disabled={saveNotes.isPending}>
                  Save Notes
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

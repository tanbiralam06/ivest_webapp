"use client"

import { useState } from "react"
import Link from "next/link"
import { format } from "date-fns"
import { CalendarDays, FileText, Plus, Link2, Video, MapPin, CalendarIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog"
import { StatusBadge } from "@/components/common/StatusBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { EmptyState } from "@/components/common/EmptyState"
import { formatDateTime, cn } from "@/lib/utils"
import { useMeetings, useCreateMeeting, type ApiMeeting } from "../api"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { toast } from "sonner"

type MeetingType = "physical" | "video_call"

function detectPlatform(url: string): { label: string; color: string } | null {
  if (!url) return null
  if (url.includes("meet.google")) return { label: "Google Meet", color: "text-blue-600" }
  if (url.includes("zoom.us")) return { label: "Zoom", color: "text-blue-500" }
  if (url.includes("teams.microsoft") || url.includes("teams.live")) return { label: "Microsoft Teams", color: "text-purple-600" }
  return { label: "Meeting link", color: "text-muted-foreground" }
}

const EMPTY: {
  title: string; date: Date | undefined; time: string
  meetingType: MeetingType; description: string; meetingLink: string; location: string
} = { title: "", date: undefined, time: "", meetingType: "physical", description: "", meetingLink: "", location: "" }

export function MeetingListPage() {
  const user = useCurrentUser()
  const { data, isLoading } = useMeetings()
  const createMeeting = useCreateMeeting()
  const [open, setOpen] = useState(false)
  const [calOpen, setCalOpen] = useState(false)
  const [form, setForm] = useState(EMPTY)

  const meetings = data?.data ?? []
  const upcoming = meetings.filter((m) => m.status !== "done")
  const past = meetings.filter((m) => m.status === "done")

  function resetForm() { setForm(EMPTY); setCalOpen(false) }
  function set<K extends keyof typeof EMPTY>(key: K, val: (typeof EMPTY)[K]) {
    setForm((p) => ({ ...p, [key]: val }))
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim() || !form.date || !form.time) return
    if (form.meetingType === "physical" && !form.location.trim()) {
      toast.error("Location is required for physical meetings"); return
    }
    if (form.meetingType === "video_call" && !form.meetingLink.trim()) {
      toast.error("Meeting link is required for video call meetings"); return
    }
    const [h, m] = form.time.split(":").map(Number)
    const scheduled = new Date(form.date)
    scheduled.setHours(h, m, 0, 0)
    await createMeeting.mutateAsync({
      title: form.title.trim(), scheduledAt: scheduled.toISOString(),
      meetingType: form.meetingType,
      description: form.description.trim() || undefined,
      meetingLink: form.meetingLink.trim() || undefined,
      location: form.location.trim() || undefined,
    })
    toast.success("Meeting scheduled")
    resetForm(); setOpen(false)
  }

  const platform = detectPlatform(form.meetingLink)

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-start justify-between gap-4">
        <PageHeader title="Meetings" description="Schedule, run, and recap trustee meetings" />
        {user?.role === "chairman" && (
          <Button size="sm" className="mt-1 shrink-0" onClick={() => setOpen(true)}>
            <Plus className="w-3.5 h-3.5 mr-1" />New Meeting
          </Button>
        )}
      </div>

      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) resetForm() }}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Schedule a meeting</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleCreate} className="space-y-5 pt-1">

            {/* Meeting type */}
            <div className="space-y-2">
              <Label>Meeting type</Label>
              <div className="grid grid-cols-2 gap-2">
                {(["physical", "video_call"] as const).map((type) => (
                  <button key={type} type="button" onClick={() => set("meetingType", type)}
                    className={cn(
                      "flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all",
                      form.meetingType === type
                        ? "border-primary bg-primary text-primary-foreground shadow-sm"
                        : "border-input bg-background text-foreground hover:bg-accent"
                    )}>
                    {type === "physical" ? <><MapPin className="w-4 h-4" />Physical</> : <><Video className="w-4 h-4" />Video Call</>}
                  </button>
                ))}
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="m-title">Title <span className="text-destructive">*</span></Label>
              <Input id="m-title" placeholder="e.g. Q3 Trustee Review"
                value={form.title} onChange={(e) => set("title", e.target.value)} required />
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Date <span className="text-destructive">*</span></Label>
                <button type="button" onClick={() => setCalOpen(true)}
                  className={cn(
                    "flex h-9 w-full items-center gap-2 rounded-lg border border-input bg-transparent px-3 text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    !form.date ? "text-muted-foreground" : "text-foreground"
                  )}>
                  <CalendarIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{form.date ? format(form.date, "dd MMM yyyy") : "Pick a date"}</span>
                </button>
              </div>
              <div className="space-y-2">
                <Label htmlFor="m-time">Time <span className="text-destructive">*</span></Label>
                <Input id="m-time" type="time" value={form.time}
                  onChange={(e) => set("time", e.target.value)} required />
              </div>
            </div>

            {/* Calendar modal */}
            <Dialog open={calOpen} onOpenChange={setCalOpen}>
              <DialogContent className="w-fit max-w-[320px] p-0 overflow-hidden" showCloseButton={false}>
                <Calendar
                  mode="single"
                  selected={form.date}
                  onSelect={(d) => { set("date", d); setCalOpen(false) }}
                  disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                />
              </DialogContent>
            </Dialog>

            {/* Location — physical only */}
            {form.meetingType === "physical" && (
              <div className="space-y-2">
                <Label htmlFor="m-location">Location <span className="text-destructive">*</span></Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="m-location" placeholder="e.g. Board Room, 2nd Floor"
                    value={form.location} onChange={(e) => set("location", e.target.value)} className="pl-9" />
                </div>
              </div>
            )}

            {/* Meeting link — video call only */}
            {form.meetingType === "video_call" && (
              <div className="space-y-2">
                <Label htmlFor="m-link">Meeting link <span className="text-destructive">*</span></Label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="m-link" type="url" placeholder="Paste Google Meet, Zoom, or Teams link"
                    value={form.meetingLink} onChange={(e) => set("meetingLink", e.target.value)} className="pl-9" />
                </div>
                {platform && (
                  <p className={cn("text-xs flex items-center gap-1.5", platform.color)}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current inline-block" />
                    {platform.label} detected
                  </p>
                )}
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="m-desc">
                Description <span className="text-xs text-muted-foreground font-normal">(optional)</span>
              </Label>
              <Textarea id="m-desc" placeholder="Agenda overview, topics to cover…" rows={3}
                value={form.description} onChange={(e) => set("description", e.target.value)}
                className="resize-none" />
            </div>

            <DialogFooter className="pt-2">
              <Button type="button" variant="ghost" onClick={() => { setOpen(false); resetForm() }}>Cancel</Button>
              <Button type="submit" disabled={createMeeting.isPending}>
                {createMeeting.isPending ? "Scheduling…" : "Schedule meeting"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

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
            {upcoming.length === 0
              ? <EmptyState icon={CalendarDays} title="No upcoming meetings" />
              : <div className="space-y-3">{upcoming.map((m) => <MeetingRow key={m.id} meeting={m} />)}</div>}
          </section>
          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Past · {past.length}
            </h2>
            <div className="space-y-3">{past.map((m) => <MeetingRow key={m.id} meeting={m} />)}</div>
          </section>
        </>
      )}
    </div>
  )
}

function MeetingRow({ meeting }: { meeting: ApiMeeting }) {
  const platform = meeting.meetingLink ? detectPlatform(meeting.meetingLink) : null
  return (
    <Link href={`/meetings/${meeting.id}`} className="block">
      <Card className="hover:shadow-sm hover:border-primary/30 transition-all cursor-pointer">
        <CardContent className="py-3 px-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-medium text-sm truncate">{meeting.title}</p>
                <span className={cn(
                  "shrink-0 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium",
                  meeting.meetingType === "physical" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                )}>
                  {meeting.meetingType === "physical"
                    ? <><MapPin className="w-2.5 h-2.5" />Physical</>
                    : <><Video className="w-2.5 h-2.5" />Video Call</>}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{formatDateTime(meeting.scheduledAt)}</p>
              {meeting.location && (
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 shrink-0" />{meeting.location}
                </p>
              )}
              {meeting.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{meeting.description}</p>
              )}
              <div className="flex items-center gap-3 mt-1.5">
                {meeting.notes && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <FileText className="w-3 h-3" />Notes
                  </span>
                )}
                {platform && (
                  <span className={cn("flex items-center gap-1 text-xs", platform.color)}>
                    <Video className="w-3 h-3" />{platform.label}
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

"use client"

import { Plus, Send, FileEdit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/common/StatusBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { formatDateTime } from "@/lib/utils"
import { useAnnouncements, usePublishAnnouncement, type ApiAnnouncement } from "../api"
import { toast } from "sonner"

const CATEGORY_LABELS: Record<string, string> = {
  general: "General", academic: "Academic", stay: "Stay", events: "Events"
}
const CATEGORY_COLORS: Record<string, string> = {
  general: "bg-neutral-100 text-neutral-600",
  academic: "bg-blue-100 text-blue-700",
  stay: "bg-green-100 text-green-700",
  events: "bg-violet-100 text-violet-700",
}

export function AnnouncementsManagePage() {
  const { data, isLoading } = useAnnouncements()
  const publish = usePublishAnnouncement()
  const announcements = data?.data ?? []
  const drafts    = announcements.filter((a) => a.status === "draft")
  const published = announcements.filter((a) => a.status === "published")

  async function handlePublish(id: string) {
    try {
      await publish.mutateAsync(id)
      toast.success("Announcement published")
    } catch {
      toast.error("Failed to publish")
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader
        title="Announcements"
        description="Compose and publish announcements for students"
        action={
          <Button size="sm" onClick={() => toast.info("Announcement form coming soon")}>
            <Plus className="w-3.5 h-3.5 mr-1" />New Announcement
          </Button>
        }
      />

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      ) : (
        <>
          {drafts.length > 0 && (
            <section className="mb-6">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-amber-600 mb-2">Drafts · {drafts.length}</h2>
              <div className="space-y-2">
                {drafts.map((a) => (
                  <AnnouncementCard key={a.id} announcement={a} onPublish={() => handlePublish(a.id)} publishing={publish.isPending} />
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Published · {published.length}</h2>
            <div className="space-y-2">
              {published.map((a) => (
                <AnnouncementCard key={a.id} announcement={a} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function AnnouncementCard({
  announcement: a,
  onPublish,
  publishing,
}: {
  announcement: ApiAnnouncement
  onPublish?: () => void
  publishing?: boolean
}) {
  return (
    <Card>
      <CardContent className="py-3 px-4">
        <div className="flex items-start justify-between gap-3 mb-1">
          <p className="font-medium text-sm">{a.title}</p>
          <StatusBadge status={a.status} />
        </div>
        <div className="flex items-center gap-2 mb-2">
          <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${CATEGORY_COLORS[a.category]}`}>
            {CATEGORY_LABELS[a.category]}
          </span>
          <span className="text-xs text-muted-foreground">
            {a.publishedAt ? formatDateTime(a.publishedAt) : `Draft by ${a.createdByName ?? "Unknown"}`}
          </span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2">{a.body}</p>
        <div className="flex gap-2 mt-2">
          {a.status === "draft" && onPublish && (
            <Button size="sm" className="h-7 text-xs" onClick={onPublish} disabled={publishing}>
              <Send className="w-3 h-3 mr-1" />Publish
            </Button>
          )}
          <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => toast.info("Edit form coming soon")}>
            <FileEdit className="w-3 h-3 mr-1" />Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

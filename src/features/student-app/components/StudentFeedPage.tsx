"use client"

import { useState } from "react"
import { Megaphone } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { EmptyState } from "@/components/common/EmptyState"
import { formatDate } from "@/lib/utils"
import { useAnnouncements, type ApiAnnouncement } from "@/features/announcements/api"
import { cn } from "@/lib/utils"

const CATEGORIES = ["all", "academic", "stay", "events", "general"] as const
type CategoryFilter = (typeof CATEGORIES)[number]

const CATEGORY_LABELS: Record<string, string> = {
  all: "All", general: "General", academic: "Academic", stay: "Stay", events: "Events"
}
const CATEGORY_COLORS: Record<string, string> = {
  general: "bg-neutral-100 text-neutral-600",
  academic: "bg-blue-100 text-blue-700",
  stay: "bg-green-100 text-green-700",
  events: "bg-violet-100 text-violet-700",
}

export function StudentFeedPage() {
  const [category, setCategory] = useState<CategoryFilter>("all")
  const { data, isLoading } = useAnnouncements()
  const published = (data?.data ?? []).filter((a) => a.status === "published")
  const filtered = category === "all" ? published : published.filter((a) => a.category === category)

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Announcements</h1>

      <div className="flex gap-1.5 flex-wrap">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            size="sm"
            variant={category === cat ? "default" : "outline"}
            className="h-7 text-xs rounded-full"
            onClick={() => setCategory(cat)}
          >
            {CATEGORY_LABELS[cat]}
          </Button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Megaphone} title="No announcements" description="Check back later for updates." />
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => <FeedItem key={a.id} announcement={a} />)}
        </div>
      )}
    </div>
  )
}

function FeedItem({ announcement: a }: { announcement: ApiAnnouncement }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <Card>
      <CardContent className="py-4 px-4">
        <div className="flex items-center gap-2 mb-2">
          <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", CATEGORY_COLORS[a.category])}>
            {CATEGORY_LABELS[a.category]}
          </span>
          {a.publishedAt && <span className="text-xs text-muted-foreground">{formatDate(a.publishedAt)}</span>}
        </div>
        <h2 className="font-semibold text-sm mb-1">{a.title}</h2>
        <p className={cn("text-sm text-muted-foreground leading-relaxed", !expanded && "line-clamp-3")}>
          {a.body}
        </p>
        {a.body.length > 150 && (
          <button className="text-xs text-primary mt-1 hover:underline" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </CardContent>
    </Card>
  )
}

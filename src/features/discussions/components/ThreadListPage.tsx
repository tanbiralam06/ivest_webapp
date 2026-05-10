"use client"

import Link from "next/link"
import { MessageSquare, Plus, Lock } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { StatusBadge } from "@/components/common/StatusBadge"
import { RelativeTime } from "@/components/common/RelativeTime"
import { PageHeader } from "@/components/common/PageHeader"
import { EmptyState } from "@/components/common/EmptyState"
import { Skeleton } from "@/components/ui/skeleton"
import { useThreads, type ApiThread } from "../api"
import { cn } from "@/lib/utils"

export function ThreadListPage() {
  const { data, isLoading } = useThreads()
  const threads = data?.data ?? []
  const open = threads.filter((t) => t.status === "open")
  const closed = threads.filter((t) => t.status === "closed")

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader
        title="Discussions"
        description="Threaded conversations among trustees"
        action={
          <Link href="/discussions" className={cn(buttonVariants({ size: "sm" }))}>
            <Plus className="w-3.5 h-3.5 mr-1" />New Thread
          </Link>
        }
      />

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      ) : (
        <>
          <section className="mb-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
              Open · {open.length}
            </h2>
            {open.length === 0 ? (
              <EmptyState icon={MessageSquare} title="No open threads" description="Start a new discussion thread." />
            ) : (
              <div className="space-y-2">
                {open.map((t) => <ThreadRow key={t.id} thread={t} />)}
              </div>
            )}
          </section>

          <section>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Closed · {closed.length}
            </h2>
            {closed.length === 0 ? (
              <p className="text-sm text-muted-foreground">No closed threads yet.</p>
            ) : (
              <div className="space-y-2">
                {closed.map((t) => <ThreadRow key={t.id} thread={t} />)}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}

function ThreadRow({ thread }: { thread: ApiThread }) {
  return (
    <Link href={`/discussions/${thread.id}`} className="block">
      <Card className="hover:shadow-sm hover:border-primary/30 transition-all cursor-pointer">
        <CardContent className="py-3 px-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-medium text-sm truncate">{thread.title}</p>
                {thread.status === "closed" && <Lock className="w-3 h-3 text-muted-foreground shrink-0" />}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{thread.authorName ?? "Unknown"}</span>
                <span>·</span>
                <RelativeTime date={thread.updatedAt} />
              </div>
              {thread.conclusion && (
                <p className="text-xs text-muted-foreground mt-1.5 line-clamp-1 italic">
                  Conclusion: {thread.conclusion}
                </p>
              )}
            </div>
            <StatusBadge status={thread.status} />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

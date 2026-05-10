"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { MessageSquare, Plus, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog"
import { StatusBadge } from "@/components/common/StatusBadge"
import { RelativeTime } from "@/components/common/RelativeTime"
import { PageHeader } from "@/components/common/PageHeader"
import { EmptyState } from "@/components/common/EmptyState"
import { Skeleton } from "@/components/ui/skeleton"
import { useThreads, useCreateThread, type ApiThread } from "../api"
import { toast } from "sonner"

export function ThreadListPage() {
  const router = useRouter()
  const { data, isLoading } = useThreads()
  const createThread = useCreateThread()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")

  const threads = data?.data ?? []
  const openThreads = threads.filter((t) => t.status === "open")
  const closed = threads.filter((t) => t.status === "closed")

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    const thread = await createThread.mutateAsync(title.trim())
    toast.success("Thread created")
    setTitle("")
    setOpen(false)
    router.push(`/discussions/${thread.id}`)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader
        title="Discussions"
        description="Threaded conversations among trustees"
        action={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="w-3.5 h-3.5 mr-1" />New Thread
          </Button>
        }
      />

      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setTitle("") }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Start a new thread</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4 pt-1">
            <div className="space-y-2">
              <Label htmlFor="thread-title">Title <span className="text-destructive">*</span></Label>
              <Input
                id="thread-title"
                placeholder="What would you like to discuss?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
                required
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={createThread.isPending}>
                {createThread.isPending ? "Creating…" : "Create thread"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      ) : (
        <>
          <section className="mb-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
              Open · {openThreads.length}
            </h2>
            {openThreads.length === 0 ? (
              <EmptyState icon={MessageSquare} title="No open threads" description="Start a new discussion thread." />
            ) : (
              <div className="space-y-2">
                {openThreads.map((t) => <ThreadRow key={t.id} thread={t} />)}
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

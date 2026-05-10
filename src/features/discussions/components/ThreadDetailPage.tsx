"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Lock, Send } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/common/StatusBadge"
import { RelativeTime } from "@/components/common/RelativeTime"
import { useThread, usePosts, useCreatePost, useCloseThread } from "../api"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function ThreadDetailPage({ threadId }: { threadId: string }) {
  const { data: thread, isLoading: loadingThread } = useThread(threadId)
  const { data: postsData, isLoading: loadingPosts } = usePosts(threadId)
  const createPost = useCreatePost(threadId)
  const closeThread = useCloseThread(threadId)
  const [reply, setReply] = useState("")

  if (loadingThread || loadingPosts) {
    return (
      <div className="max-w-3xl mx-auto space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-24 rounded-xl" />
      </div>
    )
  }

  if (!thread) return <p className="text-muted-foreground">Thread not found.</p>

  const posts = postsData?.data ?? []

  async function handleReply() {
    if (!reply.trim()) return
    try {
      await createPost.mutateAsync(reply.trim())
      setReply("")
      toast.success("Reply posted")
    } catch {
      toast.error("Failed to post reply")
    }
  }

  async function handleClose() {
    try {
      await closeThread.mutateAsync(undefined)
      toast.success("Thread closed")
    } catch {
      toast.error("Failed to close thread")
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div>
        <Link href="/discussions" className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "mb-2 -ml-1 text-muted-foreground")}>
          <ArrowLeft className="w-3.5 h-3.5 mr-1" />Discussions
        </Link>
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-lg font-bold leading-snug">{thread.title}</h1>
          <StatusBadge status={thread.status} />
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Started by {thread.authorName ?? "Unknown"} · {posts.length} replies
        </p>
      </div>

      {thread.conclusion && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="py-3 px-4">
            <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-1">Conclusion</p>
            <p className="text-sm text-green-900">{thread.conclusion}</p>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardContent className="py-3 px-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                    {(post.authorName ?? "?")[0]}
                  </div>
                  <span className="text-sm font-medium">{post.authorName ?? "Unknown"}</span>
                </div>
                <RelativeTime date={post.createdAt} />
              </div>
              <p className="text-sm text-foreground leading-relaxed">{post.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {thread.status === "open" && (
        <Card>
          <CardContent className="py-3 px-4 space-y-2">
            <Textarea
              placeholder="Write a reply…"
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              rows={3}
              className="resize-none text-sm"
            />
            <div className="flex items-center justify-between">
              <Button size="sm" variant="outline" className="text-xs" onClick={handleClose} disabled={closeThread.isPending}>
                <Lock className="w-3 h-3 mr-1" />Close Thread
              </Button>
              <Button size="sm" onClick={handleReply} disabled={!reply.trim() || createPost.isPending}>
                <Send className="w-3.5 h-3.5 mr-1" />Reply
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

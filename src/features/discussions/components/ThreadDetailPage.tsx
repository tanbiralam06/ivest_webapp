"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Lock, Send, CheckCheck } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/common/StatusBadge"
import { RelativeTime } from "@/components/common/RelativeTime"
import { useThread, usePosts, useCreatePost, useCloseThread } from "../api"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

function Avatar({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-violet-100 text-violet-700",
    "bg-amber-100 text-amber-700",
    "bg-green-100 text-green-700",
    "bg-rose-100 text-rose-700",
    "bg-cyan-100 text-cyan-700",
  ]
  const color = colors[name.charCodeAt(0) % colors.length]
  const sz = size === "sm" ? "w-7 h-7 text-[10px]" : "w-9 h-9 text-xs"
  return (
    <div className={cn("rounded-full flex items-center justify-center font-bold shrink-0", sz, color)}>
      {initials}
    </div>
  )
}

export function ThreadDetailPage({ threadId }: { threadId: string }) {
  const currentUser = useCurrentUser()
  const { data: thread, isLoading: loadingThread } = useThread(threadId)
  const { data: postsData, isLoading: loadingPosts } = usePosts(threadId)
  const createPost = useCreatePost(threadId)
  const closeThread = useCloseThread(threadId)
  const [reply, setReply] = useState("")
  const [showClose, setShowClose] = useState(false)
  const [conclusion, setConclusion] = useState("")
  const bottomRef = useRef<HTMLDivElement>(null)

  const posts = postsData?.data ?? []

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [posts.length])

  async function handleReply() {
    if (!reply.trim()) return
    try {
      await createPost.mutateAsync(reply.trim())
      setReply("")
    } catch {
      toast.error("Failed to post reply")
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      handleReply()
    }
  }

  async function handleClose() {
    try {
      await closeThread.mutateAsync(conclusion.trim() || undefined)
      setShowClose(false)
      setConclusion("")
      toast.success("Thread closed")
    } catch {
      toast.error("Failed to close thread")
    }
  }

  if (loadingThread || loadingPosts) {
    return (
      <div className="flex flex-col h-[calc(100vh-4rem)] max-w-3xl mx-auto">
        <div className="p-4 border-b space-y-2">
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-3 w-1/4" />
        </div>
        <div className="flex-1 p-4 space-y-4 overflow-y-auto">
          {[...Array(4)].map((_, i) => (
            <div key={i} className={cn("flex gap-2", i % 2 === 1 && "flex-row-reverse")}>
              <Skeleton className="w-7 h-7 rounded-full shrink-0" />
              <Skeleton className={cn("h-14 rounded-2xl", i % 2 === 1 ? "w-48" : "w-64")} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!thread) return <p className="text-muted-foreground p-4">Thread not found.</p>

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-3xl mx-auto">
      {/* Header */}
      <div className="shrink-0 px-4 pt-3 pb-3 border-b bg-background">
        <Link
          href="/discussions"
          className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "-ml-2 mb-1 text-muted-foreground text-xs h-7")}
        >
          <ArrowLeft className="w-3 h-3 mr-1" />Discussions
        </Link>
        <div className="flex items-center justify-between gap-2">
          <h1 className="font-bold text-base leading-snug truncate">{thread.title}</h1>
          <div className="flex items-center gap-2 shrink-0">
            <StatusBadge status={thread.status} />
            {thread.status === "open" && (
              <Button
                size="sm"
                variant="outline"
                className="text-xs h-7 text-muted-foreground"
                onClick={() => setShowClose((v) => !v)}
              >
                <Lock className="w-3 h-3 mr-1" />Close
              </Button>
            )}
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-0.5">
          Started by {thread.authorName ?? "Unknown"} · {posts.length} {posts.length === 1 ? "reply" : "replies"}
        </p>
      </div>

      {/* Conclusion banner */}
      {thread.conclusion && (
        <div className="shrink-0 mx-4 mt-3 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5">
          <p className="text-[10px] font-semibold text-green-700 uppercase tracking-wide mb-0.5">Conclusion</p>
          <p className="text-sm text-green-900">{thread.conclusion}</p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {posts.length === 0 && (
          <p className="text-center text-xs text-muted-foreground pt-8">No replies yet. Be the first to reply.</p>
        )}
        {posts.map((post) => {
          const isMine = post.authorId === currentUser?.id
          const name = post.authorName ?? "Unknown"
          return (
            <div key={post.id} className={cn("flex gap-2 items-end", isMine && "flex-row-reverse")}>
              {!isMine && <Avatar name={name} />}
              <div className={cn("max-w-[75%] space-y-1", isMine && "items-end flex flex-col")}>
                {!isMine && (
                  <p className="text-[11px] font-semibold text-muted-foreground pl-1">{name}</p>
                )}
                <div
                  className={cn(
                    "px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed",
                    isMine
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  )}
                >
                  {post.body}
                </div>
                <p className={cn("text-[10px] text-muted-foreground px-1", isMine && "text-right")}>
                  <RelativeTime date={post.createdAt} />
                </p>
              </div>
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Close thread panel */}
      {showClose && (
        <div className="shrink-0 mx-4 mb-2 rounded-xl border border-amber-200 bg-amber-50 p-3 space-y-2">
          <p className="text-xs font-semibold text-amber-800">Close this thread?</p>
          <Textarea
            placeholder="Optional: add a conclusion or summary…"
            value={conclusion}
            onChange={(e) => setConclusion(e.target.value)}
            rows={2}
            className="resize-none text-sm bg-white"
          />
          <div className="flex gap-2 justify-end">
            <Button size="sm" variant="outline" className="text-xs h-7" onClick={() => setShowClose(false)}>
              Cancel
            </Button>
            <Button size="sm" className="text-xs h-7 bg-amber-600 hover:bg-amber-700" onClick={handleClose} disabled={closeThread.isPending}>
              <CheckCheck className="w-3 h-3 mr-1" />Confirm Close
            </Button>
          </div>
        </div>
      )}

      {/* Input bar */}
      {thread.status === "open" && (
        <div className="shrink-0 border-t bg-background px-4 py-3">
          <div className="flex gap-2 items-end">
            {currentUser && <Avatar name={currentUser.name} />}
            <div className="flex-1 relative">
              <Textarea
                placeholder="Write a reply…"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                className="resize-none text-sm pr-10 min-h-[38px] max-h-32 overflow-y-auto rounded-2xl"
              />
              <Button
                size="icon"
                className="absolute right-1.5 bottom-1.5 h-6 w-6 rounded-full"
                onClick={handleReply}
                disabled={!reply.trim() || createPost.isPending}
              >
                <Send className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {thread.status === "closed" && (
        <div className="shrink-0 border-t bg-muted/40 px-4 py-3 text-center">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
            <Lock className="w-3 h-3" />This thread is closed
          </p>
        </div>
      )}
    </div>
  )
}

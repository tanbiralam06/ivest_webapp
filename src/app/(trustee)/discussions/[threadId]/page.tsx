"use client"

import { use } from "react"
import { ThreadDetailPage } from "@/features/discussions/components/ThreadDetailPage"

export default function Page({ params }: { params: Promise<{ threadId: string }> }) {
  const { threadId } = use(params)
  return <ThreadDetailPage threadId={threadId} />
}

"use client"

import { relativeTime } from "@/lib/utils"

export function RelativeTime({ date }: { date: string | Date }) {
  return (
    <time className="text-xs text-muted-foreground" dateTime={new Date(date).toISOString()}>
      {relativeTime(date)}
    </time>
  )
}

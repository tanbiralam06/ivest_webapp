export type Role = "chairman" | "trustee" | "volunteer" | "student"

export interface User {
  id: string
  name: string
  email: string
  phone?: string | null
  role: Role
  isActive: boolean
  createdAt: string
}

export interface Thread {
  id: string
  title: string
  createdBy: string
  createdByName: string
  status: "open" | "closed"
  postCount: number
  lastReplyAt: string
  conclusion: string | null
  createdAt: string
  updatedAt: string
}

export interface Post {
  id: string
  threadId: string
  authorId: string
  authorName: string
  body: string
  createdAt: string
}

export interface AgendaItem {
  id: string
  body: string
  order: number
}

export interface Meeting {
  id: string
  title: string
  scheduledAt: string
  status: "scheduled" | "in_progress" | "done"
  notes: string | null
  createdBy: string
  createdByName: string
  startedAt: string | null
  endedAt: string | null
  agendaItems: AgendaItem[]
  decisionCount: number
  createdAt: string
}

export interface Decision {
  id: string
  title: string
  body: string
  outcome: "approved" | "rejected" | "deferred"
  voteYes: number
  voteNo: number
  voteAbstain: number
  sourceType: "meeting" | "thread" | "direct"
  meetingId: string | null
  meetingTitle: string | null
  threadId: string | null
  threadTitle: string | null
  decidedAt: string
  createdBy: string
  createdByName: string
  isLocked: boolean
  lockedBy: string | null
  chairmanOverride: "yes" | "no" | null
  createdAt: string
}

export interface StayRecord {
  id: string
  studentId: string
  studentName: string
  studentRole: "student" | "volunteer"
  bedNumber: number
  checkIn: string
  checkOut: string | null
  notes: string | null
  createdBy: string
  createdAt: string
}

export interface Announcement {
  id: string
  title: string
  body: string
  category: "general" | "academic" | "stay" | "events"
  status: "draft" | "published"
  decisionId: string | null
  publishedAt: string | null
  createdBy: string
  createdByName: string
  createdAt: string
}

export function isTrusteeRole(role: Role): boolean {
  return role === "chairman" || role === "trustee"
}

export function isResidentRole(role: Role): boolean {
  return role === "student" || role === "volunteer"
}

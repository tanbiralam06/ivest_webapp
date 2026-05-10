"use client"

import { useState } from "react"
import { Search, Lock } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { OutcomeBadge } from "@/components/common/OutcomeBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { formatDate } from "@/lib/utils"
import { useDecisions, useLockDecision, type ApiDecision } from "../api"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { toast } from "sonner"

export function DecisionsPage() {
  const [query, setQuery] = useState("")
  const user = useCurrentUser()
  const { data, isLoading } = useDecisions(query || undefined)
  const decisions = data?.data ?? []

  const fromMeeting = decisions.filter((d) => d.sourceType === "meeting")
  const fromThread  = decisions.filter((d) => d.sourceType === "thread")
  const direct      = decisions.filter((d) => d.sourceType === "direct")

  return (
    <div className="max-w-3xl mx-auto">
      <PageHeader title="Decisions" description="The permanent institutional decision log" />

      <div className="relative mb-5">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search decisions…"
          className="pl-9"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      ) : (
        <>
          {fromMeeting.length > 0 && (
            <DecisionGroup label="From Meetings" decisions={fromMeeting} userRole={user?.role} />
          )}
          {fromThread.length > 0 && (
            <DecisionGroup label="From Threads" decisions={fromThread} userRole={user?.role} />
          )}
          {direct.length > 0 && (
            <DecisionGroup label="Direct" decisions={direct} userRole={user?.role} />
          )}
          {decisions.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-10">
              {query ? "No decisions match your search." : "No decisions recorded yet."}
            </p>
          )}
        </>
      )}
    </div>
  )
}

function DecisionGroup({ label, decisions, userRole }: { label: string; decisions: ApiDecision[]; userRole?: string }) {
  return (
    <section className="mb-6">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{label}</h2>
      <div className="space-y-2">
        {decisions.map((d) => <DecisionCard key={d.id} decision={d} userRole={userRole} />)}
      </div>
    </section>
  )
}

function DecisionCard({ decision, userRole }: { decision: ApiDecision; userRole?: string }) {
  const [expanded, setExpanded] = useState(false)
  const lock = useLockDecision(decision.id)
  const total = decision.voteYes + decision.voteNo + decision.voteAbstain

  async function handleLock() {
    try {
      await lock.mutateAsync()
      toast.success("Decision locked")
    } catch {
      toast.error("Failed to lock decision")
    }
  }

  return (
    <Card className={decision.isLocked ? "border-green-200" : ""}>
      <CardContent className="py-3 px-4">
        <div className="flex items-start justify-between gap-3 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            {decision.isLocked && <Lock className="w-3.5 h-3.5 text-green-600 shrink-0" />}
            <p className="font-medium text-sm">{decision.title}</p>
          </div>
          <OutcomeBadge outcome={decision.outcome} />
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2 flex-wrap">
          <span>{formatDate(decision.decidedAt)}</span>
          {total > 0 && <><span>·</span><span>✓{decision.voteYes} ✗{decision.voteNo} —{decision.voteAbstain}</span></>}
          {decision.meetingTitle && <span className="truncate">· {decision.meetingTitle}</span>}
          {decision.threadTitle && <span className="truncate">· {decision.threadTitle}</span>}
        </div>

        {expanded && (
          <p className="text-sm text-foreground leading-relaxed mb-2 border-t border-border pt-2">{decision.body}</p>
        )}

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-6 text-xs px-2" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show less" : "Show more"}
          </Button>
          {userRole === "chairman" && !decision.isLocked && (
            <Button variant="ghost" size="sm" className="h-6 text-xs px-2 text-green-700"
              onClick={handleLock} disabled={lock.isPending}>
              <Lock className="w-3 h-3 mr-1" />Lock
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

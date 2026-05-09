"use client"

import { useState } from "react"
import { Search, Lock, ExternalLink } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { OutcomeBadge } from "@/components/common/OutcomeBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { formatDate } from "@/lib/utils"
import { DUMMY_DECISIONS } from "@/lib/dummy-data"
import { Decision } from "@/types"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { toast } from "sonner"

export function DecisionsPage() {
  const [query, setQuery] = useState("")
  const user = useCurrentUser()

  const filtered = DUMMY_DECISIONS.filter((d) =>
    d.title.toLowerCase().includes(query.toLowerCase()) ||
    d.body.toLowerCase().includes(query.toLowerCase())
  )

  const fromMeeting = filtered.filter((d) => d.sourceType === "meeting")
  const fromThread  = filtered.filter((d) => d.sourceType === "thread")
  const direct      = filtered.filter((d) => d.sourceType === "direct")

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

      {fromMeeting.length > 0 && (
        <DecisionGroup label="From Meetings" decisions={fromMeeting} userRole={user?.role} />
      )}
      {fromThread.length > 0 && (
        <DecisionGroup label="From Threads" decisions={fromThread} userRole={user?.role} />
      )}
      {direct.length > 0 && (
        <DecisionGroup label="Direct" decisions={direct} userRole={user?.role} />
      )}
      {filtered.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-10">No decisions match your search.</p>
      )}
    </div>
  )
}

function DecisionGroup({ label, decisions, userRole }: { label: string; decisions: Decision[]; userRole?: string }) {
  return (
    <section className="mb-6">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{label}</h2>
      <div className="space-y-2">
        {decisions.map((d) => <DecisionCard key={d.id} decision={d} userRole={userRole} />)}
      </div>
    </section>
  )
}

function DecisionCard({ decision, userRole }: { decision: Decision; userRole?: string }) {
  const [expanded, setExpanded] = useState(false)
  const total = decision.voteYes + decision.voteNo + decision.voteAbstain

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

        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
          <span>{formatDate(decision.decidedAt)}</span>
          <span>·</span>
          {total > 0 && <span>✓{decision.voteYes} ✗{decision.voteNo} —{decision.voteAbstain}</span>}
          {decision.meetingTitle && (
            <span className="flex items-center gap-1 truncate"><ExternalLink className="w-3 h-3" />{decision.meetingTitle}</span>
          )}
          {decision.threadTitle && (
            <span className="flex items-center gap-1 truncate"><ExternalLink className="w-3 h-3" />{decision.threadTitle}</span>
          )}
        </div>

        {expanded && (
          <p className="text-sm text-foreground leading-relaxed mb-2 border-t border-border pt-2">{decision.body}</p>
        )}

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-6 text-xs px-2" onClick={() => setExpanded(!expanded)}>
            {expanded ? "Show less" : "Show more"}
          </Button>
          <Button variant="ghost" size="sm" className="h-6 text-xs px-2">
            Create Announcement
          </Button>
          {userRole === "chairman" && !decision.isLocked && (
            <Button variant="ghost" size="sm" className="h-6 text-xs px-2 text-green-700"
              onClick={() => toast.success("Decision locked (demo)")}>
              <Lock className="w-3 h-3 mr-1" />Lock
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

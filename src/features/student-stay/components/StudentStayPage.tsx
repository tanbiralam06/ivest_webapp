"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { RoleBadge } from "@/components/common/RoleBadge"
import { PageHeader } from "@/components/common/PageHeader"
import { formatDate } from "@/lib/utils"
import { useStayRecords, useCheckoutStay, type ApiStayRecord } from "../api"
import { toast } from "sonner"

const BED_COLORS = ["bg-blue-400", "bg-emerald-400", "bg-violet-400", "bg-amber-400"]
const BED_LABELS = ["Bed 1", "Bed 2", "Bed 3", "Bed 4"]

function dateToOffset(dateStr: string): number {
  const start = new Date("2026-04-01").getTime()
  const end   = new Date("2026-05-31").getTime()
  const d     = new Date(dateStr).getTime()
  return Math.max(0, Math.min(100, ((d - start) / (end - start)) * 100))
}

export function StudentStayPage() {
  const { data, isLoading } = useStayRecords()
  const checkout = useCheckoutStay()
  const all = data?.data ?? []
  const active = all.filter((r) => !r.checkOut)

  async function handleCheckout(id: string) {
    try {
      await checkout.mutateAsync({ id, checkOut: new Date().toISOString().split("T")[0] })
      toast.success("Stay closed")
    } catch {
      toast.error("Failed to close stay")
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="Student Stay"
        description="Track office accommodation"
        action={
          <Button size="sm" onClick={() => toast.info("Add stay form coming soon")}>
            <Plus className="w-3.5 h-3.5 mr-1" />Add Stay
          </Button>
        }
      />

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => <Skeleton key={i} className="h-20 rounded-xl" />)}
        </div>
      ) : (
        <>
          {/* Currently staying */}
          <Card className="mb-6 border-primary/20 bg-primary/5">
            <CardContent className="py-3 px-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
                Currently Staying · {active.length} / 4 beds occupied
              </p>
              <div className="flex gap-3 flex-wrap">
                {active.map((r) => (
                  <div key={r.id} className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${BED_COLORS[(r.bedNumber - 1) % 4]}`} />
                    <span className="text-sm font-medium">{r.studentName ?? "Unknown"}</span>
                    {r.studentRole && <RoleBadge role={r.studentRole} />}
                    <span className="text-xs text-muted-foreground">{BED_LABELS[(r.bedNumber - 1) % 4]}</span>
                  </div>
                ))}
                {active.length === 0 && <p className="text-sm text-muted-foreground">No active stays.</p>}
              </div>
            </CardContent>
          </Card>

          {/* Gantt timeline */}
          <Card>
            <CardContent className="py-4 px-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-4">Stay Timeline — Apr–May 2026</p>
              <div className="grid grid-cols-[140px_1fr] gap-2 mb-2">
                <div />
                <div className="flex justify-between text-[10px] text-muted-foreground">
                  <span>Apr 1</span><span>Apr 15</span><span>May 1</span><span>May 15</span><span>May 31</span>
                </div>
              </div>
              <div className="space-y-2">
                {all.map((record) => {
                  const start = dateToOffset(record.checkIn)
                  const end = dateToOffset(record.checkOut ?? "2026-05-31")
                  const width = Math.max(2, end - start)
                  return (
                    <div key={record.id} className="grid grid-cols-[140px_1fr] gap-2 items-center">
                      <div>
                        <p className="text-xs font-medium truncate">{record.studentName ?? "Unknown"}</p>
                        <p className="text-[10px] text-muted-foreground capitalize">{record.studentRole ?? ""}</p>
                      </div>
                      <div className="relative h-7 bg-muted/50 rounded">
                        <div
                          className={`absolute top-1 bottom-1 rounded ${BED_COLORS[(record.bedNumber - 1) % 4]} opacity-80 flex items-center px-2`}
                          style={{ left: `${start}%`, width: `${width}%` }}
                        >
                          <span className="text-[10px] text-white font-medium truncate">{BED_LABELS[(record.bedNumber - 1) % 4]}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Records list */}
          <div className="mt-6 space-y-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">All Records</h2>
            {all.map((r) => (
              <StayRecordRow key={r.id} record={r} onCheckout={() => handleCheckout(r.id)} checkingOut={checkout.isPending} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function StayRecordRow({ record: r, onCheckout, checkingOut }: { record: ApiStayRecord; onCheckout: () => void; checkingOut: boolean }) {
  return (
    <Card>
      <CardContent className="py-3 px-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-medium text-sm">{r.studentName ?? "Unknown"}</span>
            {r.studentRole && <RoleBadge role={r.studentRole} />}
            <span className={`w-2 h-2 rounded-full ${BED_COLORS[(r.bedNumber - 1) % 4]}`} />
            <span className="text-xs text-muted-foreground">{BED_LABELS[(r.bedNumber - 1) % 4]}</span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            {formatDate(r.checkIn)} → {r.checkOut ? formatDate(r.checkOut) : <span className="text-green-600 font-medium">Present</span>}
          </p>
        </div>
        {!r.checkOut && (
          <Button size="sm" variant="outline" className="h-7 text-xs" onClick={onCheckout} disabled={checkingOut}>
            Close Stay
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

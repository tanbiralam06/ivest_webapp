"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RoleBadge } from "@/components/common/RoleBadge"
import { formatDate } from "@/lib/utils"
import { useCurrentUser } from "@/hooks/useCurrentUser"
import { DUMMY_STAY_RECORDS } from "@/lib/dummy-data"
import { BedDouble } from "lucide-react"
import { EmptyState } from "@/components/common/EmptyState"

const BED_COLORS = ["bg-blue-400", "bg-emerald-400", "bg-violet-400", "bg-amber-400"]

export function StudentProfilePage() {
  const user = useCurrentUser()
  const myStays = DUMMY_STAY_RECORDS.filter((r) => r.studentId === user?.id)
  const activeStay = myStays.find((r) => !r.checkOut)

  if (!user) return null

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">My Profile</h1>

      {/* Profile card */}
      <Card>
        <CardContent className="py-4 px-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
              {user.name[0]}
            </div>
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="mt-1"><RoleBadge role={user.role} /></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current stay */}
      {activeStay && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="py-3 px-4">
            <p className="text-xs font-semibold text-green-700 uppercase tracking-wide mb-2">Currently Staying</p>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${BED_COLORS[activeStay.bedNumber - 1]}`} />
              <span className="text-sm font-medium">Bed {activeStay.bedNumber}</span>
              <span className="text-xs text-green-700">Since {formatDate(activeStay.checkIn)}</span>
            </div>
            {activeStay.notes && (
              <p className="text-xs text-green-700/70 mt-1">{activeStay.notes}</p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Stay history */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Stay History</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {myStays.length === 0 ? (
            <EmptyState icon={BedDouble} title="No stay records" description="You haven't stayed at the IVEST office yet." />
          ) : (
            <div className="space-y-2">
              {myStays.map((r) => (
                <div key={r.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${BED_COLORS[r.bedNumber - 1]}`} />
                    <span className="text-sm font-medium">Bed {r.bedNumber}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">
                      {formatDate(r.checkIn)} → {r.checkOut ? formatDate(r.checkOut) : <span className="text-green-600 font-medium">Present</span>}
                    </p>
                    {r.notes && <p className="text-[10px] text-muted-foreground mt-0.5 italic">{r.notes}</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

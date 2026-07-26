import { User, MapPin, Briefcase, ShieldCheck } from "lucide-react"

interface TrusteeCardProps {
  name: string
  role: string
  profession: string
  address: string
  isHeaderRole?: boolean
}

export function TrusteeCard({ name, role, profession, address, isHeaderRole }: TrusteeCardProps) {
  return (
    <div className={`rounded-2xl border bg-card p-6 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between group relative overflow-hidden ${
      isHeaderRole ? "border-primary/40 bg-gradient-to-b from-primary/5 via-card to-card" : "border-border/60"
    }`}>
      {/* Top Accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${
        role.includes("Chairman") ? "bg-gradient-to-r from-amber-500 to-emerald-500" :
        role.includes("Secretary") || role.includes("Treasurer") ? "bg-primary" : "bg-border/60"
      }`} />

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            role.includes("Chairman") ? "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20" :
            role.includes("Secretary") || role.includes("Treasurer") ? "bg-primary/10 text-primary border border-primary/20" :
            "bg-secondary text-muted-foreground border border-border/50"
          }`}>
            {role}
          </span>
          <ShieldCheck className="h-4 w-4 text-emerald-600 opacity-60" />
        </div>

        <div>
          <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h4>
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mt-1">
            <Briefcase className="h-3.5 w-3.5 shrink-0" />
            <span>{profession}</span>
          </p>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 flex items-start gap-2 text-xs text-muted-foreground">
        <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
        <span className="leading-relaxed">{address}</span>
      </div>
    </div>
  )
}

import { Quote, Award, GraduationCap } from "lucide-react"

interface StudentCardProps {
  name: string
  roleOrField: string
  quote: string
  imageSrc?: string
  achievement?: string
}

export function StudentCard({ name, roleOrField, quote, imageSrc, achievement }: StudentCardProps) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between relative group">
      <div>
        <div className="flex items-center gap-4 mb-4">
          <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-primary/20 via-blue-500/20 to-emerald-500/20 flex items-center justify-center font-bold text-primary text-xl border border-primary/20 shrink-0 group-hover:scale-105 transition-transform overflow-hidden">
            {imageSrc ? (
              <img src={imageSrc} alt={name} className="h-full w-full object-cover" />
            ) : (
              name.slice(0, 2).toUpperCase()
            )}
          </div>
          <div>
            <h4 className="font-bold text-foreground text-base group-hover:text-primary transition-colors">
              {name}
            </h4>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {roleOrField}
            </p>
          </div>
        </div>

        <div className="relative pl-3 border-l-2 border-primary/30 mb-4">
          <p className="text-sm text-muted-foreground italic leading-relaxed">
            "{quote}"
          </p>
        </div>
      </div>

      {achievement && (
        <div className="mt-2 pt-3 border-t border-border/40 flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Award className="h-4 w-4 text-amber-500 shrink-0" />
          <span className="truncate">{achievement}</span>
        </div>
      )}
    </div>
  )
}

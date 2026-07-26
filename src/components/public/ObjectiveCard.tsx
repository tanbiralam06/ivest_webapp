import { ComponentType } from "react"

interface ObjectiveCardProps {
  icon: ComponentType<{ className?: string }>
  title: string
  description: string
  badge?: string
}

export function ObjectiveCard({ icon: Icon, title, description, badge }: ObjectiveCardProps) {
  return (
    <div className="group relative rounded-2xl border border-border/60 bg-card p-6 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
            <Icon className="h-6 w-6" />
          </div>
          {badge && (
            <span className="px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase rounded-full bg-secondary text-muted-foreground border border-border/50">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  )
}

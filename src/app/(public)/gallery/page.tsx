import { Camera, Calendar, Award, Users } from "lucide-react"

export const metadata = {
  title: "Media Gallery — IVEST",
  description: "Photo archive of IVEST trust activities, annual scholar meets, scholarship distribution events, and community initiatives.",
}

const galleryEvents = [
  {
    title: "Annual Scholar Distribution Meet",
    category: "Scholarships",
    date: "Annual Event",
    description: "Distribution of monthly stipends and textbook allowances to newly selected secondary scholars.",
  },
  {
    title: "Interactive Mentorship Session",
    category: "Academic",
    date: "Kolkata HQ",
    description: "Trustees and academic advisors conducting career guidance workshops for higher secondary students.",
  },
  {
    title: "Vidyasagar Jayanti & Tribute",
    category: "Commemoration",
    date: "September Ceremony",
    description: "Honoring the legacy and educational principles of Shri Ishwar Chandra Vidyasagar with students.",
  },
  {
    title: "Science & Higher Studies Orientation",
    category: "Workshops",
    date: "West Bengal Outreach",
    description: "Guiding science stream scholars towards university research and competitive exam preparation.",
  },
  {
    title: "Alumni Meet & Fellowships",
    category: "Alumni",
    date: "Kolkata Meetup",
    description: "Past scholars returning as young professionals to mentor current recipients.",
  },
  {
    title: "Educational Material Distribution",
    category: "Community",
    date: "Statewide Drive",
    description: "Distribution of reference books, e-learning content, and study guides.",
  },
]

export default function GalleryPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-secondary/60 border-b border-border/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Memories & Milestones</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            IVEST Media Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Highlights from our annual student meets, scholarship distributions, and educational workshops across West Bengal.
          </p>
        </div>
      </section>

      {/* Gallery Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryEvents.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-border/60 bg-card overflow-hidden shadow-sm hover:shadow-md transition-all group"
            >
              {/* Image Placeholder Banner */}
              <div className="h-48 bg-gradient-to-tr from-primary/10 via-emerald-500/10 to-blue-500/10 flex flex-col items-center justify-center p-6 text-center border-b border-border/40 relative">
                <Camera className="h-10 w-10 text-primary/40 group-hover:scale-110 transition-transform mb-2" />
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-background/80 text-foreground border border-border/60">
                  {item.category}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  <span>{item.date}</span>
                </div>
                <h3 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

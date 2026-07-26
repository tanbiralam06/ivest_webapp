import { StudentCard } from "@/components/public/StudentCard"
import { GraduationCap, Award, CheckCircle2 } from "lucide-react"

export const metadata = {
  title: "Our Students & Scholars — IVEST",
  description: "Discover the inspiring journeys and achievements of meritorious students supported by IVEST.",
}

const allScholars = [
  {
    name: "Dr. Kalipada Jana",
    roleOrField: "Postdoctoral Fellow, University of Basel",
    quote: "IVEST helped me throughout my career to achieve my goal of pursuing advanced research in Chemistry.",
    achievement: "Postdoc Fellow in Chemistry (Switzerland)",
  },
  {
    name: "Arindom Debnath",
    roleOrField: "Content Moderator at Gear Inc.",
    quote: "IVEST has always supported me as a backbone, not only with scholarship aid, but with continuous guidance for our future.",
    achievement: "Professional Career Graduate",
  },
  {
    name: "Arijit Chakrabarty",
    roleOrField: "Postal Department (GDS ABPM)",
    quote: "I got vital financial and mental support from IVEST during my critical academic years. I am very thankful.",
    achievement: "Government Service Appointment",
  },
  {
    name: "Sambaran Banerjee",
    roleOrField: "Engineering & Applied Sciences",
    quote: "The scholarship allowed me to focus completely on my engineering studies without constant financial anxiety.",
    achievement: "Meritorious Engineering Scholar",
  },
  {
    name: "Anindita Dutta",
    roleOrField: "Higher Secondary & Graduate Studies",
    quote: "IVEST gave me the opportunity and books to continue my studies after secondary examination.",
    achievement: "Academic Merit Scholar",
  },
  {
    name: "Mehedi Hasan",
    roleOrField: "Science & Mathematics Stream",
    quote: "The trust encouraged me to aim high and provided the resources needed to excel in competitive examinations.",
    achievement: "STEM Discipline Scholar",
  },
  {
    name: "Rehena Khatun",
    roleOrField: "Humanities & Social Sciences",
    quote: "Being an IVEST scholar boosted my confidence and ensured my education never stopped.",
    achievement: "Higher Education Merit Scholar",
  },
  {
    name: "Debnath Sarkar",
    roleOrField: "Undergraduate Scholar",
    quote: "Grateful to IVEST for standing by students from humble family backgrounds.",
    achievement: "Undergraduate Merit Awardee",
  },
  {
    name: "Dipanjan Ghosh",
    roleOrField: "Technical & Vocational Studies",
    quote: "The monthly stipend covered my educational materials and exam fees smoothly.",
    achievement: "Technical Discipline Scholar",
  },
]

export default function StudentsPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-secondary/60 border-b border-border/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Inspiration & Pride</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Our Scholars & Beneficiaries
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Meet the bright young minds who overcame adversity with dedication and IVEST scholarship support.
          </p>
        </div>
      </section>

      {/* Scholars Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allScholars.map((scholar, idx) => (
            <StudentCard key={idx} {...scholar} />
          ))}
        </div>
      </section>

      {/* Alumni Community Note */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-secondary/40 border border-border/60 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground">Are You an IVEST Scholar or Alumnus?</h3>
            <p className="text-sm text-muted-foreground">
              We love keeping in touch with our scholars as they advance in their careers. Get in touch to share your story or join our mentor network.
            </p>
          </div>
          <a
            href="mailto:ivestkolkata@gmail.com"
            className="px-6 py-3 rounded-full bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors shrink-0"
          >
            Connect With Us
          </a>
        </div>
      </section>
    </div>
  )
}

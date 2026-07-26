import Link from "next/link"
import {
  GraduationCap,
  Award,
  BookOpen,
  HeartHandshake,
  BookMarked,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  ShieldCheck,
  Building2,
  School
} from "lucide-react"
import { ObjectiveCard } from "@/components/public/ObjectiveCard"
import { StudentCard } from "@/components/public/StudentCard"

export const metadata = {
  title: "IVEST — Ishwarchandra Vidyasagar Educational and Social Trust",
  description: "Non-profit registered trust in West Bengal helping meritorious students from financially weak backgrounds pursue higher education.",
}

const objectives = [
  {
    icon: SearchIcon,
    title: "Identify & Select Meritorious Students",
    description:
      "Pinpoint talented, hardworking students from underprivileged families following secondary (Madhyamik or equivalent) examinations.",
    badge: "Selection",
  },
  {
    icon: HeartHandshake,
    title: "Provide Financial Assistance",
    description:
      "Offer vital aid through scholarships, stipends, loans, rewards, and academic allowances for higher education expenses.",
    badge: "Support",
  },
  {
    icon: ShieldCheck,
    title: "Equal Opportunity & Service",
    description:
      "Carry out all trust activities without profit motive and with zero distinction or discrimination on gender, caste, creed, or religion.",
    badge: "Integrity",
  },
  {
    icon: BookOpen,
    title: "Encourage Higher Learning",
    description:
      "Guide youth towards university degrees, research fellowships, technical education, and professional development.",
    badge: "Growth",
  },
  {
    icon: School,
    title: "Promote Educational Activities",
    description:
      "Undertake mentorship programs, career workshops, and academic enrichment initiatives for student progress.",
    badge: "Development",
  },
  {
    icon: BookMarked,
    title: "Publishing & Digital Learning",
    description:
      "Publish textbooks, study aids, pamphlets, and e-learning resources to support wider academic advancement.",
    badge: "Knowledge",
  },
]

function SearchIcon(props: { className?: string }) {
  return <GraduationCap {...props} />
}

const featuredStudents = [
  {
    name: "Dr. Kalipada Jana",
    roleOrField: "Postdoctoral Fellow, University of Basel",
    quote: "IVEST helped me throughout my academic career to achieve my dream of pursuing doctoral and postdoctoral research in Chemistry.",
    achievement: "Postdoc Fellow in Switzerland",
  },
  {
    name: "Arindom Debnath",
    roleOrField: "Content Moderator at Gear Inc.",
    quote: "IVEST has always supported me as a backbone—not only with scholarships, but by continuously guiding our future whenever needed.",
    achievement: "Professional Graduate",
  },
  {
    name: "Arijit Chakrabarty",
    roleOrField: "Postal Department (GDS ABPM)",
    quote: "I received invaluable financial and moral support from IVEST during crucial years of my education. Eternally grateful.",
    achievement: "Government Service",
  },
]

export default function PublicHomePage() {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/80 via-background to-background pt-12 pb-20 md:pt-20 md:pb-28 border-b border-border/40">
        {/* Subtle decorative circles */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold uppercase tracking-wider shadow-sm animate-in fade-in duration-500">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ishwarchandra Vidyasagar Educational & Social Trust</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15]">
              Empowering Meritorious Minds Across{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-600 to-emerald-600">
                West Bengal
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed font-normal">
              A non-profit registered public charitable trust dedicated to identifying bright, underprivileged students and funding their higher studies to transform lives.
            </p>

            {/* Hero CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/scholarships"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base shadow-lg shadow-emerald-600/25 transition-all hover:scale-105"
              >
                <span>Apply for Scholarship</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-card hover:bg-secondary border border-border text-foreground font-semibold text-base shadow-sm transition-all"
              >
                <span>Our Mission & Legacy</span>
              </Link>
            </div>

            {/* Quick Badges */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-muted-foreground border-t border-border/40 max-w-xl mx-auto">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Est. June 2013 in Kolkata</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>100% Non-Profit Trust</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Merit-Based Scholarship Aid</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-primary/10 via-emerald-500/10 to-blue-600/10 border border-primary/20 p-8 md:p-12 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-700 dark:text-emerald-400">2013</p>
              <p className="text-xs sm:text-sm text-muted-foreground font-bold uppercase tracking-wider">Year Founded</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold text-primary">300+</p>
              <p className="text-xs sm:text-sm text-muted-foreground font-bold uppercase tracking-wider">Scholars Funded</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold text-amber-600">100%</p>
              <p className="text-xs sm:text-sm text-muted-foreground font-bold uppercase tracking-wider">Charitable Non-Profit</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-700">WB</p>
              <p className="text-xs sm:text-sm text-muted-foreground font-bold uppercase tracking-wider">Statewide Reach</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Our Mandate</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Core Objectives of the Trust
          </h2>
          <p className="text-base text-muted-foreground">
            Guided by the noble vision of Ishwarchandra Vidyasagar, IVEST focuses on removing financial barriers to education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {objectives.map((obj, idx) => (
            <ObjectiveCard key={idx} {...obj} />
          ))}
        </div>
      </section>

      {/* Tribute & Story Section */}
      <section className="bg-secondary/40 py-16 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Our Roots & Inspiration</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                Carrying Forward the Legacy of Shri Ishwarchandra Vidyasagar
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Formed in <strong>June 2013</strong> in Kolkata by a dedicated collective of academics and working professionals, IVEST upholds the timeless ideal that quality education should be accessible to all deserving minds regardless of financial constraints.
              </p>
              <p className="text-base text-muted-foreground leading-relaxed">
                We believe that no meritorious student who clears secondary school (Madhyamik) should be forced to abandon their dreams due to poverty. Our scholarship grants, academic stipends, and residential support ensure they reach higher education and meaningful careers.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  <span>Read Full About IVEST</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Card / Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-border/80 bg-card p-8 shadow-lg space-y-6 relative overflow-hidden">
                <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xl">
                  <Award className="h-6 w-6" />
                </div>
                <blockquote className="text-base text-foreground italic font-medium leading-relaxed">
                  "Education is the most powerful instrument for social reform, self-reliance, and uplifting families out of poverty."
                </blockquote>
                <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm text-foreground">Ishwar Chandra Vidyasagar</p>
                    <p className="text-xs text-muted-foreground">Reformer, Educator & Humanitarian</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-secondary rounded-full text-muted-foreground">
                    1820 – 1891
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Scholars & Alumni Testimonials */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Impact & Success</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Meet Our Scholars & Alumni
          </h2>
          <p className="text-base text-muted-foreground">
            Hear from students whose educational journeys were supported by IVEST scholarships and mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredStudents.map((student, idx) => (
            <StudentCard key={idx} {...student} />
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/students"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-sm transition-all"
          >
            <span>View More Student Stories</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-primary to-blue-700 text-white p-10 md:p-14 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-left max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Are You a Student Seeking Scholarship Support?
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              If you have passed your secondary exams with strong academic records and need financial aid to continue higher studies, apply today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/scholarships"
              className="px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm text-center shadow-md transition-all hover:scale-105"
            >
              Apply Now
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm text-center border border-white/20 transition-all"
            >
              Contact Trust
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

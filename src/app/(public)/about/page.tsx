import Link from "next/link"
import { TrusteeCard } from "@/components/public/TrusteeCard"
import {
  BookOpen,
  ShieldCheck,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  Coins,
  Building2,
  Library,
  BookMarked,
  Sparkles
} from "lucide-react"

export const metadata = {
  title: "About Us — IVEST",
  description: "Learn about the history, financial corpus, core objects, and leadership directory of Ishwarchandra Vidyasagar Educational and Social Trust.",
}

const trusteesData = [
  {
    name: "Dr. Santanu Datta",
    role: "Chairman",
    profession: "Scientist",
    address: "106 Purbadiganta, Santoshpur, Kolkata 700 075, India",
    isHeaderRole: true,
  },
  {
    name: "Shri Bhaskar Sen",
    role: "Vice-Chairman",
    profession: "Retired Banker",
    address: "22/5E Genexx Valley, D.H. Road, P.O: Joka, Kolkata 700 104, India",
    isHeaderRole: true,
  },
  {
    name: "Dr. Sujit Kumar Biswas",
    role: "Secretary",
    profession: "University Professor",
    address: "10/C Dr. Suresh Sarkar Road, Kolkata 700 014, India",
    isHeaderRole: true,
  },
  {
    name: "Shri Ashim Choudhury",
    role: "Treasurer",
    profession: "Former Chief Scientist, CIMFR",
    address: "Tolly Tower, 113, NSC Bose Road, Kolkata 700 040, India",
    isHeaderRole: true,
  },
  {
    name: "Dr. Silanjan Bhattacharya",
    role: "Trustee",
    profession: "University Professor",
    address: "A63 Purbadiganta, Santoshpur, Kolkata 700 075, India",
  },
  {
    name: "Shri Biplabaditya Basu",
    role: "Trustee",
    profession: "Retired Banker",
    address: "AH 61 Talbagan, Kestopur, Kolkata 700 102, India",
  },
  {
    name: "Mrs. Susmita Bhattacharyya",
    role: "Trustee",
    profession: "Teacher",
    address: "A63 Purbadiganta, Santoshpur, Kolkata 700 075, India",
  },
]

export default function AboutPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Header Banner */}
      <section className="bg-secondary/60 border-b border-border/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Est. June 2013 · Kolkata, West Bengal</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            About IVEST
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ishwarchandra Vidyasagar Educational and Social Trust is a public charitable trust formed to empower bright, underprivileged students in West Bengal through higher education.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl font-bold text-foreground tracking-tight">
              Formation & Core Purpose
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              <strong>Ishwarchandra Vidyasagar Educational and Social Trust (IVEST) </strong>was formed in <strong>June 2013</strong> at Kolkata, West Bengal by a group of dedicated professionals from academic, scientific, and financial fields. Its Registered Office is situated at <strong>106 Purbadiganta, Santoshpur, Kolkata – 700075, India</strong>.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              As the name suggests, the Trust has been established following the principles of the great educationist and social reformer of Bengal, <strong>Shri Ishwar Chandra Vidyasagar</strong>. The main purpose of the Trust is to establish an educational and social public charitable trust to identify and provide financial assistance to meritorious students from socially and economically backward families presently residing in West Bengal for pursuing higher studies.
            </p>

            <div className="pt-4 border-t border-border/40 space-y-3">
              <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>Registered Office: 106 Purbadiganta, Santoshpur, Kolkata – 700075</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>Operating Scope: Statewide outreach across West Bengal & institutions throughout India</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border/80 bg-card p-8 shadow-lg space-y-6 relative overflow-hidden">
              <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xl">
                <Award className="h-6 w-6" />
              </div>
              <blockquote className="text-base text-foreground italic font-medium leading-relaxed">
                "The trust upholds the timeless vision of Shri Ishwar Chandra Vidyasagar that quality education is the most potent catalyst for social equality and human dignity."
              </blockquote>
              <div className="pt-4 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span>Non-Profit Charitable Trust</span>
                <span>Reg. June 2013</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Section 1: Income & Trust Corpus */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-50/90 via-blue-50/60 to-emerald-100/50 border border-emerald-200/80 p-8 md:p-12 shadow-sm relative overflow-hidden space-y-6">
          <div className="flex items-center gap-3 text-emerald-700 dark:text-emerald-500 font-bold uppercase tracking-wider text-xs">
            <Coins className="h-5 w-5" />
            <span>Financial Transparency & Corpus</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Trust Income & Financial Model
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-3 bg-card/90 p-6 rounded-2xl border border-emerald-200/60 shadow-sm">
              <h3 className="text-lg font-bold text-emerald-800 dark:text-emerald-400 flex items-center justify-between gap-2">
                <span>Initial Seed Corpus</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-600 text-white shadow-xs">₹10 Lakh</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The initial corpus of the Trust was <strong>Rs. 10 Lakh</strong> received as a personal donation from <strong>Dr. Santanu Datta</strong>, Chairman of the Trust.
              </p>
            </div>

            <div className="space-y-3 bg-card/90 p-6 rounded-2xl border border-emerald-200/60 shadow-sm">
              <h3 className="text-lg font-bold text-primary">
                Asset & Growth Management
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                The trust in due course procures moveables and immoveable properties acquired from time to time by bequest, purchase, exchange, grant, subscription, settlement, donation, and contribution. All funds are strictly deployed for public charitable causes without commercial profit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Important Section 2: Detailed Core Objects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Mandate & Mandated Scope</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Objects of the Trust
          </h2>
          <p className="text-base text-muted-foreground">
            All objects and activities of the trust are confined to India, conducted without any profit motive, and without distinction of gender, caste, creed, religion, or race.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3">
            <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-foreground">1. Identify & Select Scholars</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To identify and select meritorious students from socially and economically backward families/communities in West Bengal who have successfully completed their secondary (Madhyamik) or equivalent exams and wish to pursue higher studies in subjects of their choice.
            </p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-foreground">2. Provide Financial Assistance</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To provide financial support through scholarships, loans, grants, stipends, prizes, rewards, and allowances determined by the Board of Trustees for studies in schools, colleges, technical/vocational institutions, and research centers in West Bengal or anywhere in India.
            </p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3">
            <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center">
              <Library className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-foreground">3. Property & Community Facilities</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To acquire, support, and make available properties for public service, such as establishing or housing public libraries, community halls, and organizing educational conferences and seminars.
            </p>
          </div>

          <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <BookMarked className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-foreground">4. Publishing & E-Learning Advancement</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              To publish books, pamphlets, periodicals, and newspapers in India including e-learning platforms for the spread and advancement of education, culture, and issues concerning underprivileged youth.
            </p>
          </div>
        </div>
      </section>

      {/* Important Section 3: Detailed Information of Chairman and Trustees */}
      <section className="bg-secondary/40 py-16 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Leadership Directory</span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Chairman & Board of Trustees
            </h2>
            <p className="text-base text-muted-foreground">
              Official board members overseeing IVEST's governance, academic standards, and trust operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trusteesData.map((trustee, idx) => (
              <TrusteeCard key={idx} {...trustee} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-card border border-border/80 p-8 md:p-12 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold text-foreground">Have Questions for the Trustees?</h3>
            <p className="text-sm text-muted-foreground">
              Get in touch with our office in Santoshpur, Kolkata, or submit a scholarship inquiry.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/scholarships"
              className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors shadow-sm"
            >
              Apply for Aid
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-sm transition-colors border border-border"
            >
              Contact Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

import Link from "next/link"
import { BookOpen, ShieldCheck, Heart, Award, Users, CheckCircle2, ArrowRight } from "lucide-react"

export const metadata = {
  title: "About Us — IVEST",
  description: "Learn about the history, mission, principles, and governance of Ishwarchandra Vidyasagar Educational and Social Trust.",
}

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-secondary/60 border-b border-border/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Our History & Values</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            About IVEST
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ishwarchandra Vidyasagar Educational and Social Trust is a public charitable trust formed to empower bright young minds in West Bengal through education.
          </p>
        </div>
      </section>

      {/* Main Narrative */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Formation & Foundation
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              IVEST was established in **June 2013** in Kolkata, West Bengal, by a dedicated group of individuals hailing from academic, medical, engineering, and social sector backgrounds. Inspired by the life and educational reforms of **Shri Ishwar Chandra Vidyasagar**, the trust was founded to ensure that merit, ambition, and hard work are never overshadowed by financial distress.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              In West Bengal, many students achieve exceptional marks in secondary examination (*Madhyamik* or equivalent school-leaving board exams) but face severe financial hurdles when striving for higher secondary, undergraduate, or professional degrees. IVEST bridges this crucial gap by providing monthly stipends, full course scholarships, textbook aid, and continuous mentorship.
            </p>

            <div className="pt-4 border-t border-border/40 space-y-4">
              <h3 className="text-xl font-bold text-foreground">Core Principles of the Trust</h3>
              <ul className="space-y-3 text-sm text-foreground">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Zero Profit Motive:</strong> Every rupee contributed or raised goes directly towards supporting student education and public charitable causes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Non-Discriminatory Aid:</strong> Assistance is provided solely on merit and economic need, without any distinction of gender, caste, creed, or religion.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Holistic Mentorship:</strong> Trustees and volunteers stay closely connected with scholars, tracking their progress and offering career guidance.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Info Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-foreground border-b border-border/50 pb-3">
                Key Trust Facts
              </h3>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Registered Entity</p>
                  <p className="font-medium text-foreground">Public Charitable Trust</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Establishment Date</p>
                  <p className="font-medium text-foreground">June 2013</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Headquarters</p>
                  <p className="font-medium text-foreground">Kolkata, West Bengal</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Inspiration</p>
                  <p className="font-medium text-foreground">Shri Ishwar Chandra Vidyasagar</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Primary Focus</p>
                  <p className="font-medium text-foreground">Higher Education Scholarships & Mentorship</p>
                </div>
              </div>

              <div className="pt-2 border-t border-border/40">
                <Link
                  href="/scholarships"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
                >
                  <span>Explore Scholarships</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Governance & Trustees Section */}
      <section className="bg-secondary/30 py-16 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Governance & Voluntary Leadership
            </h2>
            <p className="text-base text-muted-foreground">
              IVEST is governed by a dedicated board of trustees and volunteers who contribute their time, resources, and expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-foreground text-lg">Academic Board</h3>
              <p className="text-sm text-muted-foreground">
                Professors, teachers, and researchers who oversee scholar selection, academic standards, and curriculum support.
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-foreground text-lg">Trustee Management</h3>
              <p className="text-sm text-muted-foreground">
                Ensures transparent financial record-keeping, policy compliance, and long-term sustainability of scholarship funds.
              </p>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3">
              <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                <Heart className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-foreground text-lg">Student & Office Stay Roster</h3>
              <p className="text-sm text-muted-foreground">
                Provides safe accommodation and study space in Kolkata for outstation students preparing for exams.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

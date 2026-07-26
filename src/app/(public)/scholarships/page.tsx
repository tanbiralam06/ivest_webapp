import { CheckCircle2 } from "lucide-react"
import { ScholarshipInquiryForm } from "@/components/public/ScholarshipInquiryForm"

export const metadata = {
  title: "Scholarship Program — IVEST",
  description: "Learn about eligibility, application process, and financial aid offered by IVEST to meritorious students.",
}

const criteriaList = [
  "Must have passed Secondary (Madhyamik or equivalent 10th standard) examination with distinction/high marks.",
  "Must come from an economically backward or low-income household in West Bengal.",
  "Must be enrolled or planning to enroll in Higher Secondary (10+2), Undergraduate, or Diploma/Professional courses.",
  "Open to all students regardless of gender, caste, creed, or religion.",
]

const steps = [
  {
    step: "01",
    title: "Application Submission",
    desc: "Submit your academic marksheet, income proof, and personal statement via the inquiry form or physical application.",
  },
  {
    step: "02",
    title: "Document Verification",
    desc: "The IVEST Trustee Academic Committee reviews the candidate's academic credentials and economic status.",
  },
  {
    step: "03",
    title: "Interview & Interaction",
    desc: "Shortlisted candidates are invited for an informal interaction with trustees to understand their goals and financial needs.",
  },
  {
    step: "04",
    title: "Scholarship Sanction",
    desc: "Approved scholars receive recurring stipends, book allowances, and ongoing mentorship throughout their program.",
  },
]

export default function ScholarshipsPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-secondary/60 border-b border-border/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Financial Aid & Support</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            IVEST Scholarship Program
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Supporting bright students from economically challenged backgrounds to ensure financial hardship never cuts short academic excellence.
          </p>
        </div>
      </section>

      {/* Eligibility & Benefits */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-bold text-foreground tracking-tight">
              Eligibility Criteria
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              IVEST scholarships are designed for students who demonstrate high academic promise but lack the financial resources to continue schooling or higher studies.
            </p>

            <ul className="space-y-4">
              {criteriaList.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-border/80 bg-card p-8 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-foreground border-b border-border/40 pb-3">
                Types of Support Provided
              </h3>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border/40">
                  <p className="font-bold text-foreground mb-1">Monthly Educational Stipends</p>
                  <p className="text-xs">Regular allowance to cover tuition fees, conveyance, and daily study costs.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border/40">
                  <p className="font-bold text-foreground mb-1">Book & Learning Allowance</p>
                  <p className="text-xs">Grants for purchasing reference textbooks, scientific calculators, and exam materials.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border/40">
                  <p className="font-bold text-foreground mb-1">Residential & Study Office Access</p>
                  <p className="text-xs">Temporary accommodation and study space support in Kolkata for outstation scholars.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Step-by-Step */}
      <section className="bg-secondary/30 py-16 border-y border-border/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">How to Apply</span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              4-Step Application Roadmap
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm space-y-3 relative">
                <span className="text-3xl font-black text-primary/20">{item.step}</span>
                <h3 className="font-bold text-foreground text-lg">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Application Inquiry Form */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border/80 bg-card p-8 md:p-12 shadow-lg space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Submit a Scholarship Inquiry
            </h2>
            <p className="text-sm text-muted-foreground">
              Fill out your basic details and academic percentage. Our trust coordinators will contact you with application instructions.
            </p>
          </div>

          <ScholarshipInquiryForm />
        </div>
      </section>
    </div>
  )
}

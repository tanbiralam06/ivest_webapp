"use client"

import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"

export function ScholarshipInquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center space-y-4 animate-in fade-in duration-300">
        <div className="h-12 w-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="text-xl font-bold text-foreground">Scholarship Inquiry Received</h3>
        <p className="text-sm text-muted-foreground">
          Thank you for submitting your details. Our Trustee Academic Committee will review your info and contact you regarding application guidelines.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-semibold text-primary underline"
        >
          Submit another inquiry
        </button>
      </div>
    )
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Student Full Name</label>
          <input
            type="text"
            placeholder="Enter full name"
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Contact Phone</label>
          <input
            type="tel"
            placeholder="10-digit mobile number"
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Email Address</label>
          <input
            type="email"
            placeholder="student@example.com"
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Madhyamik / Secondary %</label>
          <input
            type="text"
            placeholder="e.g. 85%"
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Current Course / Desired Field of Study</label>
        <input
          type="text"
          placeholder="e.g. Higher Secondary Science, B.Sc, Engineering diploma"
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          required
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-foreground uppercase tracking-wider">Brief Family & Financial Background</label>
        <textarea
          rows={3}
          placeholder="Describe your family occupation and financial situation..."
          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
      </div>

      <button
        type="submit"
        className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
      >
        <Send className="h-4 w-4" />
        <span>Submit Scholarship Inquiry</span>
      </button>
    </form>
  )
}

import { MapPin, Phone, Mail } from "lucide-react"
import { ContactForm } from "@/components/public/ContactForm"

export const metadata = {
  title: "Contact Us — IVEST",
  description: "Get in touch with Ishwarchandra Vidyasagar Educational and Social Trust in Kolkata, West Bengal.",
}

export default function ContactPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-secondary/60 border-b border-border/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">Reach Out</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Contact IVEST
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have questions about scholarship applications, student support, or trust activities? We are here to assist.
          </p>
        </div>
      </section>

      {/* Main Grid: Details + Form */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-border/80 bg-card p-8 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-foreground border-b border-border/40 pb-3">
                Registered Office Address
              </h2>

              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">IVEST Headquarters</p>
                    <p className="text-muted-foreground leading-relaxed">
                      106, Purba Diganta, Santoshpur,<br />
                      Kolkata, West Bengal 700075, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Phone Assistance</p>
                    <p className="text-muted-foreground">+91 7980216015</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Email Communications</p>
                    <p className="text-muted-foreground">ivestkolkata@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="rounded-3xl border border-border/80 bg-card overflow-hidden shadow-sm h-64">
              <iframe
                className="w-full h-full border-0"
                src="https://maps.google.com/maps?q=Purba%20Diganta%2C%20Santoshpur%2C%20Kolkata%2C%20West%20Bengal%20700075&t=m&z=14&output=embed&iwloc=near"
                title="IVEST Office Location Map"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-border/80 bg-card p-8 md:p-10 shadow-lg space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Send Us a Message</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Fill out the form below and a trustee or representative will respond promptly.
                </p>
              </div>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

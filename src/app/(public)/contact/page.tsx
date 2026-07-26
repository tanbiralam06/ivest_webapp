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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14745.11692591373!2d88.38955723669457!3d22.493704330837055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02715dda244b31%3A0xa02fe25d90583b90!2sISHWARCHANDRA%20VIDYASAGAR%20EDUCATIONAL%20AND%20SOCIAL%20TRUST!5e0!3m2!1sen!2sus!4v1785088159408!5m2!1sen!2sus"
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

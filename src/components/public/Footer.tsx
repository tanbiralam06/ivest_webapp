import Link from "next/link"
import { MapPin, Phone, Mail, ArrowUpRight, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary/70 text-foreground border-t border-border/80">
      {/* Top Banner Accent */}
      <div className="h-1.5 bg-gradient-to-r from-primary via-emerald-600 to-blue-600 w-full" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link href="/" className="inline-block bg-white p-2 rounded-xl border border-border shadow-sm hover:border-primary/40 transition-colors">
              <img
                src="/Ivest-Logo.webp"
                alt="IVEST Logo"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A non-profit registered public charitable trust dedicated to helping meritorious students from financially weak backgrounds in West Bengal pursue higher education.
            </p>
            <p className="text-xs text-muted-foreground font-medium">
              Registered Non-Profit Trust · Kolkata, West Bengal · Est. June 2013
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Scholars", href: "/students" },
                { label: "Scholarship Program", href: "/scholarships" },
                { label: "Media Gallery", href: "/gallery" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group font-medium"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Contact Information</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="leading-snug">106, Purba Diganta, Santoshpur, Kolkata, West Bengal 700075</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-emerald-600 shrink-0" />
                <a href="tel:+917980216015" className="hover:text-primary transition-colors font-medium">
                  +91 7980216015
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue-600 shrink-0" />
                <a href="mailto:ivestkolkata@gmail.com" className="hover:text-primary transition-colors font-medium">
                  ivestkolkata@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Portal & Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Get Involved</h4>
            <p className="text-sm text-muted-foreground">
              Know a deserving student or want to contribute to our educational trust? Reach out to us.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                href="/scholarships"
                className="w-full text-center py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
              >
                <Heart className="h-4 w-4 fill-white/20" />
                <span>Apply for Scholarship</span>
              </Link>
              <Link
                href="/login"
                className="w-full text-center py-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-foreground font-semibold text-sm shadow-sm transition-colors"
              >
                Trustee & Student Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-col md:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} Ishwarchandra Vidyasagar Educational and Social Trust (IVEST). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>In memory of Shri Ishwarchandra Vidyasagar</span>
            <Link href="/contact" className="hover:text-primary transition-colors font-medium">
              Privacy & Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

import Link from "next/link"
import { GraduationCap, MapPin, Phone, Mail, ArrowUpRight, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-800">
      {/* Top Banner Accent */}
      <div className="h-1.5 bg-gradient-to-r from-primary via-emerald-500 to-blue-500 w-full" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white leading-none">IVEST</h3>
                <p className="text-xs text-slate-400">Ishwarchandra Vidyasagar Educational & Social Trust</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              A non-profit registered public charitable trust dedicated to helping meritorious students from financially weak backgrounds in West Bengal pursue higher education.
            </p>
            <p className="text-xs text-slate-500">
              Registered Non-Profit Trust · Kolkata, West Bengal · Est. June 2013
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Navigation</h4>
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
                    className="text-slate-400 hover:text-white transition-colors inline-flex items-center gap-1 group"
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
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Contact Information</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>106, Purba Diganta, Santoshpur, Kolkata, West Bengal 700075</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <a href="tel:+917980216015" className="hover:text-white transition-colors">
                  +91 7980216015
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <a href="mailto:ivestkolkata@gmail.com" className="hover:text-white transition-colors">
                  ivestkolkata@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Portal & Support */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Get Involved</h4>
            <p className="text-sm text-slate-400">
              Know a deserving student or want to contribute to our educational trust? Reach out to us.
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <Link
                href="/scholarships"
                className="w-full text-center py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Heart className="h-4 w-4" />
                <span>Apply for Scholarship</span>
              </Link>
              <Link
                href="/login"
                className="w-full text-center py-2.5 rounded-lg border border-slate-700 hover:bg-slate-900 text-slate-300 font-medium text-sm transition-colors"
              >
                Trustee & Student Portal
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Ishwarchandra Vidyasagar Educational and Social Trust (IVEST). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>In memory of Shri Ishwar Chandra Vidyasagar</span>
            <Link href="/contact" className="hover:text-slate-400 transition-colors">
              Privacy & Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

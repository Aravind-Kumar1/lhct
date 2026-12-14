import Link from "next/link";
import { ArrowUpRight, Landmark, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { TRUST_INFO } from "@/lib/trust-data";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-emerald-deep text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16 lg:px-8">
        <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" size="md" />
            <p className="text-sm leading-relaxed text-white/75">
              A faith-based charitable trust dedicated to nurturing children,
              supporting widows, and serving families across Hyderabad since{" "}
              {TRUST_INFO.foundedYear}.
            </p>
            <blockquote className="border-l-2 border-coral pl-4 text-xs italic leading-relaxed text-sage-tint/90">
              &ldquo;{TRUST_INFO.quote}&rdquo;
            </blockquote>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-sage-tint/80">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/activities", label: "Activities & Outreach" },
                { href: "/gallery", label: "Photo Gallery" },
                { href: "/donate", label: "Donate / Get Involved" },
                { href: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-white/75 transition hover:text-white"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-sage-tint/80">
              Reach Us
            </h3>
            <div className="mt-4 space-y-3.5 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                <p className="leading-relaxed">{TRUST_INFO.address}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                <div className="flex flex-col gap-1">
                  {TRUST_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="transition hover:text-white"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-coral" />
                <a
                  href={`mailto:${TRUST_INFO.email}`}
                  className="transition hover:text-white"
                >
                  {TRUST_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Direct Support Card */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.18em] text-sage-tint/80">
              Direct Giving
            </h3>
            <div className="mt-4 rounded-2xl border border-white/15 bg-white/8 p-4 text-xs backdrop-blur-sm">
              <div className="flex items-center gap-2 font-semibold text-white">
                <Landmark className="h-4 w-4 text-amber-warm" />
                <span>SBI Account</span>
              </div>
              <p className="mt-2 text-white/75">
                A/C:{" "}
                <span className="font-mono font-semibold text-white">
                  {TRUST_INFO.bankDetails.accountNumber}
                </span>
              </p>
              <p className="mt-1 text-white/75">
                IFSC:{" "}
                <span className="font-mono font-semibold text-white">
                  {TRUST_INFO.bankDetails.ifscCode}
                </span>
              </p>
              <Link
                href="/donate"
                className="mt-3.5 inline-flex w-full items-center justify-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-emerald-deep transition hover:bg-sage-mist"
              >
                <span>Scan QR / Give</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-6 text-center text-xs text-white/65 sm:mt-12 sm:flex-row sm:pt-8 sm:text-left">
          <p>
            &copy; 2026 {TRUST_INFO.name}. All rights reserved.
          </p>
          <p className="font-medium text-sage-tint">{TRUST_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { TRUST_INFO } from "@/lib/trust-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/activities", label: "Activities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-pure bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 lg:px-8">
        {/* Left: Brand Logo */}
        <div className="justify-self-start">
          <BrandLogo variant="light" size="md" />
        </div>

        {/* Center: Centered Pill Dock Navigation */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-border-pure bg-sage-mist/75 p-1.5 shadow-2xs md:flex md:justify-self-center"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-white text-emerald-deep shadow-sm ring-1 ring-border-pure"
                    : "text-slate-600 hover:bg-white/60 hover:text-emerald-deep"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Phone Quick-Link + Donate CTA (Desktop) */}
        <div className="hidden items-center justify-self-end gap-3 md:flex">
          <a
            href={TRUST_INFO.phones[1].href}
            className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-sage-mist hover:text-emerald-brand xl:inline-flex"
            aria-label={`Call ${TRUST_INFO.phones[1].display}`}
          >
            <Phone className="h-3.5 w-3.5 text-emerald-brand" />
            <span>{TRUST_INFO.phones[1].display}</span>
          </a>
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-deep hover:shadow-md active:translate-y-0"
          >
            <Heart className="h-4 w-4 fill-coral text-coral" />
            <span>Donate</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/donate"
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-brand px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
          >
            <Heart className="h-3.5 w-3.5 fill-coral text-coral" />
            <span>Donate</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-pure bg-sage-mist text-emerald-deep transition hover:bg-sage-tint"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          mobileOpen
            ? "grid-rows-[1fr] opacity-100 border-t border-border-pure"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-0 bg-white">
          <nav
            className="flex flex-col gap-1 px-4 py-4"
            aria-label="Mobile Navigation"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-sage-mist text-emerald-deep ring-1 ring-sage-tint"
                      : "text-slate-700 hover:bg-sage-mist/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-2 grid grid-cols-2 gap-2.5 pt-2 border-t border-border-pure">
              <a
                href={TRUST_INFO.phones[1].href}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-border-pure bg-sage-mist/60 px-3 py-3 text-xs font-semibold text-emerald-deep"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-brand" />
                <span>Call Office</span>
              </a>
              <Link
                href="/donate"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-emerald-brand px-3 py-3 text-xs font-semibold text-white shadow-sm"
              >
                <Heart className="h-3.5 w-3.5 fill-coral text-coral" />
                <span>Donate Now</span>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

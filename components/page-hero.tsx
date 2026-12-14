import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  breadcrumb: string;
}

export function PageHero({
  title,
  subtitle,
  eyebrow,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border-pure bg-gradient-to-b from-sage-mist via-sage-mist/60 to-white">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-sage-tint/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-coral-soft/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500"
        >
          <Link href="/" className="transition hover:text-emerald-brand">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-emerald-brand">{breadcrumb}</span>
        </nav>

        {eyebrow && (
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-sage-tint bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-brand shadow-2xs">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            {eyebrow}
          </span>
        )}
        <h1 className="font-serif-display text-3xl font-bold tracking-tight text-emerald-deep sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}

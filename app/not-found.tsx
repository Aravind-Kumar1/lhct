import Link from "next/link";
import { ArrowLeft, Heart } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <span className="rounded-full bg-sage-mist px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand ring-1 ring-sage-tint">
        Page Not Found
      </span>
      <h1 className="mt-4 font-serif-display text-4xl font-bold text-emerald-deep sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        The page you are looking for may have moved or is no longer available.
        Explore our activities, gallery, or return home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-deep"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/donate"
          className="inline-flex items-center gap-2 rounded-full border border-border-pure bg-sage-mist px-6 py-3 text-sm font-semibold text-emerald-deep transition hover:bg-sage-tint"
        >
          <Heart className="h-4 w-4 fill-coral text-coral" />
          <span>Donate / Get Involved</span>
        </Link>
      </div>
    </section>
  );
}

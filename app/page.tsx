import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  HandHeart,
  Heart,
  Home,
  Landmark,
  MapPin,
  Phone,
  QrCode,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import { HeroBannerCarousel } from "@/components/hero-banner-carousel";
import { ImpactSelector } from "@/components/impact-selector";
import { PillarTabs } from "@/components/pillar-tabs";
import { Reveal } from "@/components/reveal";
import { GALLERY_PHOTOS, TRUST_INFO } from "@/lib/trust-data";

const MARQUEE_ITEMS = [
  "Serving Hyderabad Since 2018",
  "LHCT Orphanage Opened 09 Mar 2025",
  "Daily Children's Meals & Care",
  "Community Food & Ration Drives",
  "Widow & Medical Relief",
  "Weekly Sunday Fellowship",
];

const TRANSPARENCY_STEPS = [
  {
    step: "01",
    icon: Users,
    title: "Identify Urgent Local Needs",
    description:
      "We connect personally with widowed elders, hospital-visiting families, and orphaned children across Shaikpet and Film Nagar.",
  },
  {
    step: "02",
    icon: HandHeart,
    title: "Deliver Direct Grassroots Aid",
    description:
      "Every rupee and donated ration kit goes straight into freshly cooked meals, dry groceries, and medical assistance cheques.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Walk Together in Care & Faith",
    description:
      "Beyond immediate relief, we offer long-term orphanage care, schooling mentorship, and weekly Sunday fellowship.",
  },
];

export default function HomePage() {
  const galleryStrip = GALLERY_PHOTOS.slice(0, 4);

  return (
    <>
      {/* 1. Rich Split Hero: Structured Editorial Left + Scrolling Carousel Right */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sage-mist/75 via-white to-white pb-10 pt-7 sm:py-14 lg:py-16">
        <div
          className="pointer-events-none absolute -left-28 top-6 h-80 w-80 rounded-full bg-sage-tint/55 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12">
            {/* Left Half: Rich Hero Copy & Highlights */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <div className="animate-hero-in inline-flex items-center gap-2 rounded-full border border-sage-tint bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-brand shadow-2xs sm:px-3.5 sm:text-xs sm:tracking-[0.16em]">
                <Sparkles className="h-3.5 w-3.5 text-coral" />
                <span>Loving Hands Charitable Trust • Est. 2018</span>
              </div>

              <h1 className="animate-hero-delay-1 font-serif-display text-[1.9rem] font-bold leading-[1.15] tracking-tight text-emerald-deep sm:text-5xl">
                Bringing Hope,{" "}
                <span className="text-emerald-brand">Nourishment</span> &amp;
                Dignity to Every Hand
              </h1>

              <p className="animate-hero-delay-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Dedicated to serving our community through compassionate social
                service and Christian faith — caring for orphaned children,
                widows, the elderly, and families in need around Hyderabad.
              </p>

              {/* Two Structured Quick-Highlight Cards inside Hero Left */}
              <div className="animate-hero-delay-2 grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="flex flex-col gap-2 rounded-2xl border border-border-pure bg-white p-3 shadow-2xs sm:flex-row sm:items-start sm:gap-3 sm:p-3.5">
                  <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sage-mist text-emerald-brand sm:h-9 sm:w-9">
                    <Home className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-deep">
                      LHCT Orphanage Home
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                      Opened 09 Mar 2025 • Film Nagar
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 rounded-2xl border border-border-pure bg-white p-3 shadow-2xs sm:flex-row sm:items-start sm:gap-3 sm:p-3.5">
                  <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-coral-soft text-coral sm:h-9 sm:w-9">
                    <Heart className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-deep">
                      Direct Community Relief
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-500">
                      Food drives, medical aid &amp; prayer
                    </p>
                  </div>
                </div>
              </div>

              <div className="animate-hero-delay-3 flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href="/donate"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-deep hover:shadow-md sm:w-auto"
                >
                  <Heart className="h-4 w-4 fill-coral text-coral" />
                  <span>Sponsor a Meal / Donate</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-pure bg-white px-6 py-3.5 text-sm font-semibold text-emerald-deep shadow-2xs transition hover:-translate-y-0.5 hover:bg-sage-mist sm:w-auto"
                >
                  <span>Our Story &amp; Mission</span>
                  <ArrowRight className="h-4 w-4 text-emerald-brand" />
                </Link>
              </div>

              <div className="animate-hero-delay-3 grid grid-cols-3 gap-2 border-t border-border-pure pt-4 text-center sm:gap-4 sm:text-left">
                <div className="rounded-xl bg-sage-mist/55 p-2 sm:rounded-none sm:bg-transparent sm:p-0">
                  <p className="font-serif-display text-base font-bold text-emerald-deep sm:text-lg">
                    2018
                  </p>
                  <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">
                    Serving Since
                  </p>
                </div>
                <div className="rounded-xl bg-sage-mist/55 p-2 sm:rounded-none sm:bg-transparent sm:p-0">
                  <p className="font-serif-display text-base font-bold text-emerald-deep sm:text-lg">
                    Film Nagar
                  </p>
                  <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">
                    Shaikpet, Hyd
                  </p>
                </div>
                <div className="rounded-xl bg-sage-mist/55 p-2 sm:rounded-none sm:bg-transparent sm:p-0">
                  <p className="font-serif-display text-base font-bold text-emerald-deep sm:text-lg">
                    100%
                  </p>
                  <p className="text-[10px] font-medium text-slate-500 sm:text-[11px]">
                    Direct Care
                  </p>
                </div>
              </div>
            </div>

            {/* Right Half: Scrolling Banner Carousel */}
            <div className="animate-hero-delay-2 lg:col-span-6">
              <HeroBannerCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ministry Ticker Strip */}
      <div className="overflow-hidden border-y border-border-pure bg-sage-mist/80 py-3">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            </span>
          ))}
        </div>
      </div>

      {/* 3. Interactive Contribution Impact Selector */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:mb-8 sm:flex-row sm:items-end sm:gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand">
                Transparent Giving
              </span>
              <h2 className="mt-1.5 font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                See Where Your Kindness Goes
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Select a support tier below to preview how your gift serves
              children, widows, and families across Hyderabad.
            </p>
          </div>
          <ImpactSelector />
        </Reveal>
      </section>

      {/* 4. Interactive Tabbed Outreach Pillars */}
      <section className="border-y border-border-pure bg-sage-mist/45 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand">
                  Programs &amp; Ministry
                </span>
                <h2 className="mt-1.5 font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                  Explore Our Core Pillars
                </h2>
              </div>
              <Link
                href="/activities"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-emerald-deep ring-1 ring-border-pure transition hover:bg-emerald-brand hover:text-white"
              >
                <span>View All Activities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <PillarTabs />
          </Reveal>
        </div>
      </section>

      {/* 5. 3-Step Accountability & How We Serve */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand">
              Direct Accountability
            </span>
            <h2 className="mt-1.5 font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
              How Every Contribution Works
            </h2>
          </div>

          <div className="mt-7 grid gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
            {TRANSPARENCY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative rounded-3xl border border-border-pure bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-emerald-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-2xl font-bold text-sage-tint">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif-display text-xl font-bold text-emerald-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* 6. Founder & Guiding Scripture Sanctuary */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <div className="grid items-center gap-7 rounded-3xl bg-emerald-deep p-6 text-white shadow-lg sm:gap-8 sm:p-10 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-8 space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-sage-tint">
                <ShieldCheck className="h-3.5 w-3.5 text-coral" />
                <span>Leadership &amp; Calling</span>
              </span>

              <blockquote className="font-serif-display text-lg font-medium italic leading-relaxed sm:text-2xl">
                &ldquo;{TRUST_INFO.quote}&rdquo;
              </blockquote>

              <p className="text-xs leading-relaxed text-white/75 sm:text-sm">
                &ldquo;{TRUST_INFO.scripture}&rdquo; —{" "}
                <span className="font-semibold text-white">
                  {TRUST_INFO.scriptureRef}
                </span>
              </p>

              <div className="flex flex-col items-center gap-3 pt-1 sm:flex-row sm:flex-wrap lg:justify-start sm:justify-center">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-emerald-deep transition hover:bg-sage-mist"
                >
                  <span>About {TRUST_INFO.founder.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="text-xs text-white/80">
                  {TRUST_INFO.founder.name} • {TRUST_INFO.founder.role}
                </span>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative h-44 w-44 overflow-hidden rounded-3xl border-4 border-white/20 bg-emerald-brand shadow-xl sm:h-56 sm:w-56">
                <Image
                  src={TRUST_INFO.founder.image}
                  alt={`${TRUST_INFO.founder.name}, ${TRUST_INFO.founder.role}`}
                  fill
                  sizes="224px"
                  className="photo-grade object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. Weekly Schedule & Interactive FAQ */}
      <section className="border-y border-border-pure bg-sage-mist/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-stretch gap-8 lg:grid-cols-12">
              {/* Left: Visiting & Fellowship Info */}
              <div className="lg:col-span-5 flex h-full flex-col justify-between rounded-3xl border border-border-pure bg-white p-6 shadow-sm sm:p-8">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sage-mist px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-brand">
                    <Calendar className="h-3.5 w-3.5 text-coral" />
                    <span>Visit &amp; Fellowship</span>
                  </span>
                  <h2 className="font-serif-display text-2xl font-bold text-emerald-deep">
                    Join Us in Film Nagar
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Welcome to visit our children&apos;s home, deliver groceries,
                    or join our weekly Sunday worship &amp; prayer gathering.
                  </p>

                  <div className="space-y-3 border-t border-border-pure pt-4 text-xs text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                      <span>{TRUST_INFO.address}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-emerald-brand" />
                      <span>Sunday Fellowship &amp; Prayer Meeting • Weekly</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-emerald-brand" />
                      <span>040-20010087 • +91 97043 14487</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage-mist px-5 py-3 text-sm font-bold text-emerald-deep ring-1 ring-sage-tint transition hover:bg-emerald-brand hover:text-white"
                >
                  <span>Schedule a Visit / Message Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Right: Interactive FAQ Accordion */}
              <div className="lg:col-span-7 flex h-full flex-col justify-between space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand">
                    Common Questions
                  </span>
                  <h2 className="mt-1 font-serif-display text-3xl font-bold text-emerald-deep">
                    Frequently Asked Questions
                  </h2>
                </div>
                <FaqAccordion />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Compact Gallery Strip + Direct QR Giving Hub */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-10 sm:space-y-12">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand">
                Community Gallery
              </span>
              <h2 className="mt-1.5 font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                Moments in Action
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-sage-mist px-5 py-2 text-sm font-semibold text-emerald-deep ring-1 ring-sage-tint transition hover:bg-emerald-brand hover:text-white"
            >
              <span>Open Full Gallery (16 Photos)</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {galleryStrip.map((photo) => (
              <Link
                key={photo.id}
                href="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-pure bg-sage-mist shadow-2xs"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="photo-grade object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 line-clamp-1 text-xs font-semibold text-white">
                  {photo.categoryLabel}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="grid items-center gap-6 rounded-3xl border border-sage-tint bg-gradient-to-br from-sage-mist/70 to-white p-5 shadow-sm sm:gap-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4 sm:space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand ring-1 ring-border-pure">
                <QrCode className="h-3.5 w-3.5 text-coral" />
                <span>Direct Giving</span>
              </span>

              <h2 className="font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                Extend a Loving Hand Today
              </h2>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
                <div className="col-span-2 sm:col-span-1 rounded-2xl border border-border-pure bg-white p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <Landmark className="h-3.5 w-3.5 text-emerald-brand" />
                    <span>SBI Account</span>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-emerald-deep">
                    {TRUST_INFO.bankDetails.accountNumber}
                  </p>
                </div>

                <div className="rounded-2xl border border-border-pure bg-white p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    IFSC Code
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-emerald-deep sm:text-sm">
                    {TRUST_INFO.bankDetails.ifscCode}
                  </p>
                </div>

                <div className="rounded-2xl border border-border-pure bg-white p-3.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Google Pay / UPI
                  </p>
                  <p className="mt-1 font-mono text-xs font-bold text-emerald-deep sm:text-sm">
                    {TRUST_INFO.bankDetails.googlePay}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3">
                <Link
                  href="/donate"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-deep sm:w-auto"
                >
                  <span>Donate &amp; Copy Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-pure bg-white px-6 py-3 text-sm font-semibold text-emerald-deep transition hover:bg-sage-mist sm:w-auto"
                >
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-full max-w-[200px] rounded-2xl border border-border-pure bg-white p-3 text-center shadow-sm sm:max-w-[220px]">
                <Image
                  src={TRUST_INFO.bankDetails.qrImage}
                  alt="Official Loving Hands Donation QR Code"
                  width={440}
                  height={440}
                  className="h-auto w-full rounded-xl"
                />
                <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-emerald-brand">
                  Scan to Donate
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

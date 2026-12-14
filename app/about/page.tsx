import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  HandHeart,
  Heart,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { TRUST_INFO } from "@/lib/trust-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Our story, mission, leadership, and the Christian faith that guides Loving Hands Charitable Trust in Hyderabad.",
};

const CORE_VALUES = [
  {
    icon: Heart,
    title: "Compassion in Action",
    text: "Serving the needy, orphaned, and elderly with genuine warmth, practical care, and personal dignity.",
  },
  {
    icon: BookOpen,
    title: "Rooted in Faith",
    text: "Following the teachings and example of Jesus Christ by uniting spiritual care with everyday kindness.",
  },
  {
    icon: ShieldCheck,
    title: "Pure Stewardship",
    text: "Direct grassroots outreach where contributions reach local families, children, and patients faithfully.",
  },
  {
    icon: Users,
    title: "Community Fellowship",
    text: "Building an inclusive, welcoming circle of support for families across Shaikpet and Film Nagar.",
  },
];

const MILESTONES = [
  {
    year: "2018",
    title: "Trust Founded",
    description:
      "Established in Film Nagar, Shaikpet to unite social welfare and Christian service.",
  },
  {
    year: "2020–2024",
    title: "Food & Medical Relief",
    description:
      "Expanded street food packet drives, dry ration kits, and hospital aid.",
  },
  {
    year: "09 Mar 2025",
    title: "Orphanage Opened",
    description:
      "Inaugurated the LHCT Children's Home providing meals, shelter, and schooling.",
  },
  {
    year: "Ongoing",
    title: "Weekly Fellowship",
    description:
      "Sunday worship, prayer, and family welfare outreach across Hyderabad.",
  },
];

const STORY_PHOTOS = [
  {
    src: "/images/gallery/gallery-06.jpeg",
    alt: "Children sharing freshly prepared meals at the orphanage",
    caption: "Daily Children's Meals",
  },
  {
    src: "/images/gallery/gallery-01.jpeg",
    alt: "Volunteers handing out food essentials in Hyderabad",
    caption: "Community Food Drives",
  },
  {
    src: "/images/gallery/gallery-04.jpeg",
    alt: "Medical and family relief assistance handover",
    caption: "Family & Medical Relief",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title="About Loving Hands Charitable Trust"
        subtitle="Our story, mission, and the Christian faith that guides our service in Hyderabad."
        breadcrumb="About Us"
      />

      {/* 1. 3-Photo Story Strip */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-14 lg:px-8">
        <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-4">
          {STORY_PHOTOS.map((photo, idx) => (
            <Reveal key={photo.src} delayMs={idx * 90}>
              <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl border border-border-pure bg-sage-mist shadow-sm">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="photo-grade object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-emerald-deep shadow-2xs">
                  {photo.caption}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 2. Flipped Leadership & Story Split (Story Left, Founder Portrait Right) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left: Who We Are & Mission */}
          <div className="lg:col-span-7">
            <Reveal className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-border-pure bg-white p-6 shadow-sm sm:p-10">
                <div>
                  <h2 className="font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                    Who We Are
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    Loving Hands Charitable Trust is a faith-based charitable
                    organisation based in Shaikpet, Hyderabad, Telangana. We are
                    committed to combining social welfare activities with
                    Christian religious service, guided by the values of love,
                    compassion, and selfless giving.
                  </p>

                  <h2 className="mt-8 font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
                    Our Mission
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    To reach out to the needy, the marginalised, and the
                    broken-hearted in our community, providing both practical
                    support and spiritual care, following the example and
                    teachings of Jesus Christ.
                  </p>

                  <div className="mt-6 rounded-2xl border-l-4 border-emerald-brand bg-sage-mist/75 p-5">
                    <p className="font-serif-display text-base italic leading-relaxed text-emerald-deep">
                      &ldquo;{TRUST_INFO.scripture}&rdquo;
                    </p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-wider text-emerald-brand">
                      — {TRUST_INFO.scriptureRef}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/activities"
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-deep"
                  >
                    <span>Explore Our Activities</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/donate"
                    className="inline-flex items-center gap-2 rounded-full border border-border-pure bg-sage-mist px-6 py-3 text-sm font-semibold text-emerald-deep transition hover:bg-sage-tint"
                  >
                    <HandHeart className="h-4 w-4 text-coral" />
                    <span>Support Our Work</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Founder Spotlight Card */}
          <div className="lg:col-span-5">
            <Reveal delayMs={120} className="h-full">
              <div className="flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-sage-tint bg-gradient-to-b from-sage-mist/60 to-white p-5 shadow-md">
                <div className="relative min-h-[280px] flex-1 w-full overflow-hidden rounded-2xl bg-white shadow-sm">
                  <Image
                    src={TRUST_INFO.founder.image}
                    alt={`${TRUST_INFO.founder.name}, ${TRUST_INFO.founder.role}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="photo-grade object-cover object-top"
                    priority
                  />
                </div>
                <div className="px-3 pb-2 pt-5 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-brand ring-1 ring-border-pure">
                    <Award className="h-3.5 w-3.5 text-coral" />
                    Founder &amp; Leadership
                  </span>
                  <h2 className="mt-3 font-serif-display text-2xl font-bold text-emerald-deep">
                    {TRUST_INFO.founder.name}
                  </h2>
                  <p className="text-sm font-semibold text-emerald-brand">
                    {TRUST_INFO.founder.role}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    Serving Hyderabad since {TRUST_INFO.foundedYear}, leading
                    Loving Hands Charitable Trust with dedication to orphaned
                    children, widows, and families facing hardship.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Milestones Track */}
      <section className="border-t border-border-pure bg-sage-mist/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand">
              Milestones
            </p>
            <h2 className="mt-2 font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
              Our Journey of Service
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {MILESTONES.map((item, idx) => (
              <Reveal key={item.year} delayMs={idx * 80} className="h-full">
                <div className="h-full rounded-3xl border border-border-pure bg-white p-6 shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                  <span className="inline-block rounded-full bg-emerald-brand px-3.5 py-1 text-xs font-bold text-white">
                    {item.year}
                  </span>
                  <h3 className="mt-4 font-serif-display text-lg font-bold text-emerald-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-brand">
            What Guides Us
          </p>
          <h2 className="mt-2 font-serif-display text-2xl font-bold text-emerald-deep sm:text-3xl">
            Our Core Values
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {CORE_VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <Reveal key={val.title} delayMs={idx * 70} className="h-full">
                <div className="h-full rounded-3xl border border-border-pure bg-white p-6 shadow-2xs transition hover:border-emerald-brand/30 hover:shadow-md">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-emerald-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-emerald-deep">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {val.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Heart,
  MapPin,
  Phone,
} from "lucide-react";
import { ACTIVITIES, GALLERY_PHOTOS, TRUST_INFO } from "@/lib/trust-data";

export function generateStaticParams() {
  return ACTIVITIES.map((activity) => ({
    slug: activity.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const activity = ACTIVITIES.find((a) => a.slug === slug);
  if (!activity) {
    return { title: "Activity Not Found" };
  }
  return {
    title: activity.title,
    description: activity.summary,
  };
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = ACTIVITIES.find((a) => a.slug === slug);

  if (!activity) {
    notFound();
  }

  const relatedPhotos = GALLERY_PHOTOS.slice(0, 4);

  return (
    <article>
      {/* Luminous Header Banner */}
      <section className="border-b border-border-pure bg-gradient-to-b from-sage-mist via-sage-mist/50 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/activities"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-brand transition hover:text-emerald-deep"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Activities</span>
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                activity.category === "social"
                  ? "bg-emerald-brand text-white"
                  : "bg-amber-warm text-white"
              }`}
            >
              {activity.categoryLabel} Activity
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <Calendar className="h-3.5 w-3.5 text-emerald-brand" />
              {activity.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-coral" />
              {activity.location}
            </span>
          </div>

          <h1 className="mt-4 font-serif-display text-3xl font-bold leading-tight text-emerald-deep sm:text-4xl lg:text-5xl">
            {activity.title}
          </h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-border-pure bg-sage-mist shadow-md">
              <Image
                src={activity.image}
                alt={activity.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="photo-grade object-cover object-center"
              />
            </div>

            <div className="flex-1 rounded-3xl border border-border-pure bg-white p-6 shadow-sm sm:p-8 space-y-5">
              {activity.content.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-slate-700"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-border-pure">
                <h2 className="font-serif-display text-xl font-bold text-emerald-deep">
                  Key Highlights
                </h2>
                <ul className="mt-4 space-y-3">
                  {activity.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 flex flex-col justify-between gap-6">
            <div className="rounded-3xl border border-border-pure bg-sage-mist/60 p-6 shadow-2xs space-y-4">
              <h3 className="font-serif-display text-xl font-bold text-emerald-deep">
                Support This Initiative
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Your contribution helps us reach more families, children, and
                vulnerable community members in Hyderabad.
              </p>
              <Link
                href="/donate"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-deep"
              >
                <Heart className="h-4 w-4 fill-coral text-coral" />
                <span>Donate Now</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border-pure bg-white px-5 py-3 text-sm font-semibold text-emerald-deep transition hover:bg-sage-mist"
              >
                <Phone className="h-4 w-4 text-emerald-brand" />
                <span>Volunteer / Inquire</span>
              </Link>
            </div>

            <div className="rounded-3xl border border-border-pure bg-white p-6 shadow-2xs">
              <h3 className="font-serif-display text-lg font-bold text-emerald-deep">
                Community Glimpses
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {relatedPhotos.map((photo) => (
                  <Link
                    key={photo.id}
                    href="/gallery"
                    className="relative aspect-square overflow-hidden rounded-2xl border border-border-pure"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="150px"
                      className="photo-grade object-cover transition hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                {TRUST_INFO.shortAddress}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
}

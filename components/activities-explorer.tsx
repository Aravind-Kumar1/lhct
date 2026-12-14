"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { ACTIVITIES } from "@/lib/trust-data";

type FilterValue = "all" | "social" | "religious";

const TABS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Activities" },
  { value: "social", label: "Social Activities" },
  { value: "religious", label: "Christian Religious Activities" },
];

export function ActivitiesExplorer() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const paramCategory = searchParams.get("category");
  const filter: FilterValue =
    paramCategory === "social" || paramCategory === "religious"
      ? paramCategory
      : "all";

  const handleFilterChange = (next: FilterValue) => {
    if (next === "all") {
      router.replace("/activities", { scroll: false });
    } else {
      router.replace(`/activities?category=${next}`, { scroll: false });
    }
  };

  const filtered =
    filter === "all"
      ? ACTIVITIES
      : ACTIVITIES.filter((item) => item.category === filter);

  return (
    <div className="space-y-8">
      {/* Filter Tabs */}
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="tablist"
        aria-label="Filter activities by category"
      >
        {TABS.map((tab) => {
          const active = filter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleFilterChange(tab.value)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-emerald-brand text-white shadow-sm"
                  : "border border-border-pure bg-white text-slate-700 hover:bg-sage-mist hover:text-emerald-deep"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid items-stretch gap-7 md:grid-cols-2">
        {filtered.map((activity, idx) => (
          <Reveal key={activity.id} delayMs={idx * 75} className="h-full">
            <article className="group grid h-full overflow-hidden rounded-3xl border border-border-pure bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-brand/30 hover:shadow-lg sm:grid-cols-12">
              <div className="relative h-56 sm:col-span-5 sm:h-full overflow-hidden bg-sage-mist">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="photo-grade object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute left-3.5 top-3.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider shadow-sm ${
                    activity.category === "social"
                      ? "bg-emerald-deep text-white"
                      : "bg-amber-warm text-white"
                  }`}
                >
                  {activity.categoryLabel}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-emerald-brand" />
                      {activity.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-coral" />
                      {activity.location}
                    </span>
                  </div>

                  <h2 className="mt-3 font-serif-display text-xl font-bold leading-snug text-emerald-deep">
                    {activity.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {activity.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-border-pure">
                  <Link
                    href={`/activities/${activity.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-sage-mist px-4 py-2 text-xs font-bold text-emerald-deep transition hover:bg-emerald-brand hover:text-white"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

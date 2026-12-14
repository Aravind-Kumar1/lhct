"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Church,
  Home,
  MapPin,
  Stethoscope,
  Utensils,
} from "lucide-react";

const PILLAR_TABS = [
  {
    id: "orphanage",
    number: "01",
    label: "LHCT Orphanage & Care Home",
    subtitle: "Inaugurated 09 March 2025",
    icon: Home,
    image: "/images/hero/hero-1.jpeg",
    location: "Film Nagar, Jubilee Hills, Hyderabad",
    description:
      "Our residential children's home provides orphaned and vulnerable children with a warm family atmosphere, daily meals, and guidance for their future.",
    points: [
      "Nutritious freshly cooked meals every day",
      "Safe residential care and study mentorship",
      "Joyful community celebrations & moral values",
    ],
    href: "/activities/lhct-orphanage-home-care",
  },
  {
    id: "food",
    number: "02",
    label: "Community Food Support Drives",
    subtitle: "Ration Kits & Meal Distribution",
    icon: Utensils,
    image: "/images/gallery/gallery-05.jpeg",
    location: "Shaikpet & Hospital Areas, Hyderabad",
    description:
      "Reaching daily-wage workers, patients' families outside hospitals, and low-income neighborhoods with fresh meal packets and dry grocery kits.",
    points: [
      "Monthly staple ration kits for struggling homes",
      "Hot meal packets distributed near hospitals",
      "Direct neighborhood outreach without middlemen",
    ],
    href: "/activities/community-food-support-drive",
  },
  {
    id: "medical",
    number: "03",
    label: "Medical & Widow Welfare",
    subtitle: "Direct Financial & Health Aid",
    icon: Stethoscope,
    image: "/images/gallery/gallery-04.jpeg",
    location: "Hyderabad, Telangana",
    description:
      "Inspired by James 1:27, we stand alongside widows, senior citizens, and families confronting sudden illness with timely financial and medical aid.",
    points: [
      "Direct assistance cheques for urgent treatments",
      "Dedicated support kits for widows & seniors",
      "Personal home visits offering practical care",
    ],
    href: "/activities/medical-and-widow-relief-assistance",
  },
  {
    id: "fellowship",
    number: "04",
    label: "Sunday Fellowship & Prayer",
    subtitle: "Weekly Spiritual Gathering",
    icon: Church,
    image: "/images/gallery/gallery-08.jpeg",
    location: "Babu Naidu Nagar, Film Nagar",
    description:
      "An open weekly Christian gathering for worship, scripture encouragement, and prayer — welcoming anyone seeking hope and spiritual community.",
    points: [
      "Weekly scripture teaching & community worship",
      "Intercessory prayer for the sick and distressed",
      "Pastoral guidance & open fellowship for all",
    ],
    href: "/activities/sunday-fellowship-prayer-meeting",
  },
];

export function PillarTabs() {
  const [activeId, setActiveId] = useState(PILLAR_TABS[0].id);
  const activeTab = PILLAR_TABS.find((t) => t.id === activeId) ?? PILLAR_TABS[0];

  return (
    <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
      {/* Left: Vertical Tab List */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 sm:gap-3">
        {PILLAR_TABS.map((tab) => {
          const isSelected = tab.id === activeId;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveId(tab.id)}
              className={`group flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-200 sm:gap-4 sm:p-4 ${
                isSelected
                  ? "border-emerald-brand bg-white shadow-md ring-1 ring-emerald-brand/20"
                  : "border-border-pure bg-white/60 hover:bg-white"
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition sm:h-12 sm:w-12 sm:rounded-2xl ${
                  isSelected
                    ? "bg-emerald-brand text-white"
                    : "bg-sage-mist text-emerald-brand group-hover:bg-sage-tint"
                }`}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-coral">
                    {tab.number}
                  </span>
                  <span className="truncate text-[11px] font-semibold text-slate-500">
                    {tab.subtitle}
                  </span>
                </div>
                <p className="mt-0.5 truncate font-serif-display text-sm font-bold text-emerald-deep sm:text-base">
                  {tab.label}
                </p>
              </div>

              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isSelected
                    ? "translate-x-0.5 text-emerald-brand"
                    : "text-slate-300 group-hover:text-slate-500"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right: Active Pillar Detail Card */}
      <div
        key={activeTab.id}
        className="animate-hero-in lg:col-span-7 overflow-hidden rounded-3xl border border-border-pure bg-white shadow-md grid sm:grid-cols-12"
      >
        <div className="relative h-52 sm:h-auto sm:min-h-[240px] sm:col-span-5 bg-sage-mist">
          <Image
            src={activeTab.image}
            alt={activeTab.label}
            fill
            sizes="(max-width: 640px) 100vw, 30vw"
            className="photo-grade object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/75 via-transparent to-transparent" />
          <span className="absolute bottom-3 left-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-emerald-deep shadow-2xs">
            <MapPin className="h-3 w-3 shrink-0 text-coral" />
            <span className="truncate">{activeTab.location}</span>
          </span>
        </div>

        <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand">
              Program {activeTab.number} • {activeTab.subtitle}
            </span>
            <h3 className="mt-2 font-serif-display text-2xl font-bold text-emerald-deep">
              {activeTab.label}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {activeTab.description}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-border-pure pt-4">
              {activeTab.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs font-medium text-emerald-deep sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-2">
            <Link
              href={activeTab.href}
              className="inline-flex items-center gap-2 rounded-full bg-sage-mist px-5 py-2.5 text-xs font-bold text-emerald-deep ring-1 ring-sage-tint transition hover:bg-emerald-brand hover:text-white"
            >
              <span>Read Full Program Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

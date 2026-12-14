"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Heart, Package, Stethoscope, Utensils } from "lucide-react";

const TIERS = [
  {
    id: "meals",
    amount: "₹500",
    title: "Children's Meal Sponsorship",
    icon: Utensils,
    badge: "Most Popular",
    summary:
      "Helps provide fresh, nutritious meals for children at the LHCT Orphanage & Care Home.",
    outcomes: [
      "Freshly cooked hot meals & drinking water",
      "Supports daily kitchen essentials in Film Nagar",
      "Celebrate a birthday or family milestone with meaning",
    ],
  },
  {
    id: "ration",
    amount: "₹1,500",
    title: "Monthly Family Ration Kit",
    icon: Package,
    badge: "Direct Relief",
    summary:
      "Equips a struggling household or widow in Shaikpet with staple rice, grains, and groceries.",
    outcomes: [
      "Staple dry rations & cooking essentials",
      "Hand-delivered directly to verified families",
      "Supports widows and elderly living alone",
    ],
  },
  {
    id: "medical",
    amount: "₹3,000",
    title: "Medical & Crisis Support",
    icon: Stethoscope,
    badge: "Urgent Aid",
    summary:
      "Contributes toward medicines, hospital visits, and emergency financial assistance.",
    outcomes: [
      "Direct assistance for urgent medical needs",
      "Health & wellness support for seniors",
      "Pastoral home visits & emotional care",
    ],
  },
  {
    id: "education",
    amount: "₹5,000",
    title: "Orphanage Care & Schooling",
    icon: Heart,
    badge: "Full Support",
    summary:
      "Sustains residential care, school notebooks, uniforms, and mentorship for a child.",
    outcomes: [
      "School supplies, books & learning mentorship",
      "Safe residential care & daily nourishment",
      "Long-term investment in a child's future",
    ],
  },
];

export function ImpactSelector() {
  const [activeId, setActiveId] = useState(TIERS[0].id);
  const selected = TIERS.find((t) => t.id === activeId) ?? TIERS[0];
  const SelectedIcon = selected.icon;

  return (
    <div className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-12">
      {/* Left: 4 Interactive Amount / Cause Cards (2x2 on mobile too) */}
      <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-3.5">
        {TIERS.map((tier) => {
          const active = tier.id === activeId;
          const Icon = tier.icon;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setActiveId(tier.id)}
              className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 sm:rounded-3xl sm:p-5 ${
                active
                  ? "border-emerald-brand bg-emerald-deep text-white shadow-lg -translate-y-0.5"
                  : "border-border-pure bg-white text-emerald-deep hover:border-emerald-brand/40 hover:bg-sage-mist/50"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition sm:h-10 sm:w-10 sm:rounded-2xl ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-sage-mist text-emerald-brand"
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider sm:px-2.5 sm:text-[10px] ${
                      active
                        ? "bg-coral text-white"
                        : "bg-sage-mist text-emerald-brand"
                    }`}
                  >
                    {tier.badge}
                  </span>
                </div>

                <p
                  className={`mt-3 font-serif-display text-xl font-bold sm:mt-4 sm:text-2xl ${
                    active ? "text-white" : "text-emerald-deep"
                  }`}
                >
                  {tier.amount}
                </p>
                <p
                  className={`mt-1 text-xs font-semibold leading-snug sm:text-sm ${
                    active ? "text-sage-tint" : "text-slate-700"
                  }`}
                >
                  {tier.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Right: Live Selected Impact Breakdown Panel */}
      <div
        key={selected.id}
        className="animate-hero-in lg:col-span-5 flex flex-col justify-between rounded-3xl border border-sage-tint bg-sage-mist/70 p-5 sm:p-8"
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-emerald-brand ring-1 ring-border-pure">
              <SelectedIcon className="h-3.5 w-3.5 text-coral" />
              <span>{selected.amount} Impact</span>
            </span>
            <span className="text-xs font-semibold text-slate-500">
              100% Grassroots Aid
            </span>
          </div>

          <h3 className="mt-4 font-serif-display text-2xl font-bold text-emerald-deep">
            {selected.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {selected.summary}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-border-pure pt-5">
            {selected.outcomes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-emerald-deep"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-2">
          <Link
            href="/donate"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-deep"
          >
            <span>Contribute {selected.amount} via UPI / Bank</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

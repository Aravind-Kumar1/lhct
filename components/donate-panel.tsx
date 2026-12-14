"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Copy,
  Gift,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  Package,
  Phone,
  QrCode,
  Smartphone,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TRUST_INFO } from "@/lib/trust-data";

const CAUSES = [
  {
    id: "orphanage",
    title: "Children's Home & Meals",
    description:
      "Support daily nutritious meals, school books, and care for children living at the LHCT Orphanage.",
  },
  {
    id: "food-kits",
    title: "Family Grocery & Ration Kits",
    description:
      "Sponsor monthly dry ration kits and essentials for underprivileged families and widows in Shaikpet.",
  },
  {
    id: "medical-aid",
    title: "Medical & Emergency Relief",
    description:
      "Help cover hospital treatments, medicines, and urgent crisis support for vulnerable individuals.",
  },
  {
    id: "ministry",
    title: "General Trust & Fellowship",
    description:
      "Empower weekly community outreach, Sunday fellowship gatherings, and general charitable operations.",
  },
];

function CopyRow({
  label,
  value,
  mono = true,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border-pure bg-white px-4 py-3 shadow-2xs">
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
          {label}
        </p>
        <p
          className={`mt-0.5 truncate text-sm font-bold text-emerald-deep sm:text-base ${
            mono ? "font-mono" : ""
          }`}
        >
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
          copied
            ? "bg-emerald-brand text-white"
            : "border border-border-pure bg-sage-mist text-emerald-deep hover:bg-emerald-brand hover:text-white"
        }`}
        aria-label={`Copy ${label}`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}

export function DonatePanel() {
  const [selectedCause, setSelectedCause] = useState(CAUSES[0].id);

  return (
    <div className="space-y-8 sm:space-y-12">
      {/* 1. Featured Giving Hub: QR Left + Bank Transfer Right (Equal Height) */}
      <Reveal>
        <div className="grid items-stretch gap-6 overflow-hidden rounded-3xl border border-sage-tint bg-gradient-to-br from-sage-mist/80 via-white to-sage-mist/40 p-4 shadow-md sm:gap-8 sm:rounded-[2rem] sm:p-10 lg:grid-cols-12">
          {/* Left: Official QR Card */}
          <div className="lg:col-span-5 flex h-full flex-col items-center justify-center rounded-2xl border border-border-pure bg-white p-5 text-center shadow-sm sm:rounded-3xl sm:p-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-sage-mist px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-brand">
              <QrCode className="h-3.5 w-3.5 text-coral" />
              <span>Scan &amp; Pay via UPI</span>
            </div>
            <div className="mt-4 w-full max-w-[220px] overflow-hidden rounded-2xl border border-border-pure bg-white p-2 sm:max-w-[260px]">
              <Image
                src={TRUST_INFO.bankDetails.qrImage}
                alt="Loving Hands Charitable Trust Official Donation QR Code"
                width={520}
                height={520}
                className="h-auto w-full rounded-xl"
                priority
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Google Pay • PhonePe • Paytm • All UPI Apps
            </p>
          </div>

          {/* Right: Direct Bank Details */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-brand text-white">
                <Landmark className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-brand">
                  Direct Bank &amp; UPI Details
                </p>
                <h2 className="font-serif-display text-2xl font-bold text-emerald-deep">
                  Instant Transfer Information
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              <CopyRow
                label="Account Holder Name"
                value={TRUST_INFO.bankDetails.accountName}
                mono={false}
              />
              <CopyRow
                label="Bank Name"
                value={TRUST_INFO.bankDetails.bankName}
                mono={false}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <CopyRow
                  label="Account Number"
                  value={TRUST_INFO.bankDetails.accountNumber}
                />
                <CopyRow
                  label="IFSC Code"
                  value={TRUST_INFO.bankDetails.ifscCode}
                />
              </div>
              <CopyRow
                label="Google Pay / UPI Phone Number"
                value={TRUST_INFO.bankDetails.googlePay}
              />
            </div>

            <p className="flex items-start gap-2 rounded-2xl border border-sage-tint bg-white p-4 text-xs leading-relaxed text-emerald-deep">
              <Smartphone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
              <span>
                Selected Purpose:{" "}
                <strong>
                  {CAUSES.find((c) => c.id === selectedCause)?.title}
                </strong>
                . Please share your transfer reference via our{" "}
                <Link href="/contact" className="font-bold underline">
                  Contact page
                </Link>{" "}
                so we can acknowledge your generosity.
              </span>
            </p>
          </div>
        </div>
      </Reveal>

      {/* 2. Choose a Cause Focus (Full Width 4-Column Row) */}
      <Reveal delayMs={80}>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-brand">
              Designate Your Gift
            </p>
            <h2 className="mt-1 font-serif-display text-2xl font-bold text-emerald-deep">
              Choose Where Your Kindness Goes
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {CAUSES.map((cause) => {
              const active = selectedCause === cause.id;
              return (
                <button
                  key={cause.id}
                  type="button"
                  onClick={() => setSelectedCause(cause.id)}
                  className={`flex h-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 sm:rounded-3xl sm:p-5 ${
                    active
                      ? "border-emerald-brand bg-sage-mist shadow-sm ring-1 ring-emerald-brand"
                      : "border-border-pure bg-white hover:bg-sage-mist/40"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-serif-display text-sm font-bold leading-snug text-emerald-deep sm:text-base">
                        {cause.title}
                      </span>
                      <span
                        className={`mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 sm:h-4 sm:w-4 ${
                          active
                            ? "border-emerald-brand bg-coral"
                            : "border-slate-300 bg-white"
                        }`}
                      />
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 sm:mt-2 sm:text-xs">
                      {cause.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* 3. Other Ways to Help + Assistance Banner (Equal Height) */}
      <Reveal delayMs={120}>
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 grid items-stretch gap-4 sm:grid-cols-3">
            {[
              {
                icon: Package,
                title: "In-Kind Donations",
                text: "Contribute rice, groceries, clothes, blankets, or school supplies directly at our Film Nagar centre.",
              },
              {
                icon: Gift,
                title: "Sponsor a Meal",
                text: "Celebrate birthdays or anniversaries by sponsoring a special meal for the children at our orphanage.",
              },
              {
                icon: Users,
                title: "Volunteer & Pray",
                text: "Join our weekend food distributions, children's mentoring sessions, and Sunday prayer meetings.",
              },
            ].map((way) => {
              const Icon = way.icon;
              return (
                <div
                  key={way.title}
                  className="flex h-full flex-col justify-between rounded-3xl border border-border-pure bg-white p-5 shadow-2xs"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-sage-mist text-emerald-brand">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif-display text-base font-bold text-emerald-deep">
                    {way.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {way.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-emerald-deep p-6 text-white shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sage-tint">
                <HeartHandshake className="h-5 w-5 text-coral" />
                <h3 className="font-serif-display text-lg font-bold text-white">
                  Need Donation Support?
                </h3>
              </div>
              <div className="mt-4 space-y-2.5 text-xs text-white/85">
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-coral" />
                  <span>{TRUST_INFO.shortAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-coral" />
                  <span>040-20010087, +91 97043 14487</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-coral" />
                  <span>{TRUST_INFO.email}</span>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-bold text-emerald-deep transition hover:bg-sage-mist"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

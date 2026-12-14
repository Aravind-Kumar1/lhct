import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ExternalLink, Heart, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { TRUST_INFO } from "@/lib/trust-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Loving Hands Charitable Trust at Babu Naidu Nagar, Film Nagar, Shaikpet, Hyderabad.",
};

export default function ContactPage() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    TRUST_INFO.address
  )}`;

  return (
    <>
      <PageHero
        eyebrow="Reach Out"
        title="Contact Us"
        subtitle="We welcome visitors, volunteers, prayer requests, and community partnerships at our Film Nagar centre."
        breadcrumb="Contact"
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 space-y-8 sm:space-y-10">
        {/* 1. Top 3 Horizontal Quick-Contact Cards (Equal Height) */}
        <div className="grid items-stretch gap-4 sm:gap-5 md:grid-cols-3">
          <Reveal delayMs={0} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-pure bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-emerald-brand">
                  <MapPin className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif-display text-lg font-bold text-emerald-deep">
                  Visit Our Centre
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {TRUST_INFO.address}
                </p>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-brand underline decoration-coral underline-offset-4 hover:text-emerald-deep"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-pure bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-emerald-brand">
                  <Phone className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif-display text-lg font-bold text-emerald-deep">
                  Call Us Directly
                </h2>
                <p className="mt-2 text-xs text-slate-500">
                  Speak with our office or Dr. B. Peter&apos;s coordination team:
                </p>
              </div>
              <div className="mt-4 flex flex-col gap-1.5 text-sm font-semibold text-emerald-deep">
                {TRUST_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="transition hover:text-emerald-brand hover:underline"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={160} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-border-pure bg-white p-6 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-mist text-emerald-brand">
                  <Mail className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-serif-display text-lg font-bold text-emerald-deep">
                  Email &amp; Fellowship
                </h2>
                <a
                  href={`mailto:${TRUST_INFO.email}`}
                  className="mt-2 inline-block text-sm font-semibold text-emerald-brand hover:underline"
                >
                  {TRUST_INFO.email}
                </a>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-600">
                Sunday Fellowship &amp; Prayer Meeting every Sunday in Film
                Nagar, Hyderabad.
              </p>
            </div>
          </Reveal>
        </div>

        {/* 2. Form-First Layout (Both Cards Equal Height) */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal className="h-full">
              <ContactForm />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delayMs={100} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-emerald-deep p-7 text-white shadow-md sm:p-8">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sage-tint">
                    <Clock className="h-3.5 w-3.5 text-coral" />
                    <span>Visiting &amp; Volunteering</span>
                  </div>
                  <h3 className="font-serif-display text-2xl font-bold leading-snug sm:text-3xl">
                    Plan a Visit to Loving Hands
                  </h3>
                  <p className="text-sm leading-relaxed text-white/80">
                    Whether you would like to celebrate a family milestone with
                    our children&apos;s home, drop off grocery kits, or join our
                    weekly prayer fellowship, please call ahead so our team can
                    welcome you warmly.
                  </p>

                  <div className="space-y-3 rounded-2xl border border-white/15 bg-white/8 p-5 text-xs text-white/85">
                    <p className="font-bold uppercase tracking-wider text-sage-tint">
                      Centre Information
                    </p>
                    <p className="leading-relaxed">{TRUST_INFO.address}</p>
                    <p>Phones: 040-20010087 • +91 97043 14487</p>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/8 p-4 text-xs italic leading-relaxed text-white/85">
                    &ldquo;{TRUST_INFO.quote}&rdquo;
                  </div>
                </div>

                <Link
                  href="/donate"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-emerald-deep transition hover:bg-sage-mist"
                >
                  <Heart className="h-4 w-4 fill-coral text-coral" />
                  <span>View Donation Details</span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { DonatePanel } from "@/components/donate-panel";

export const metadata: Metadata = {
  title: "Donate & Get Involved",
  description:
    "Support Loving Hands Charitable Trust in Hyderabad via official UPI QR code, SBI bank transfer, in-kind gifts, or volunteering.",
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Donate & Get Involved"
        subtitle="Support our mission of love, service, and Christian faith in the community."
        breadcrumb="Donate"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <DonatePanel />
      </section>
    </>
  );
}

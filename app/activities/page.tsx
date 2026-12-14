import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { ActivitiesExplorer } from "@/components/activities-explorer";

export const metadata: Metadata = {
  title: "Activities & Events",
  description:
    "Social service programs, orphanage care, food drives, and Christian religious fellowship activities organized by Loving Hands Charitable Trust.",
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Outreach & Ministry"
        title="Activities & Events"
        subtitle="Social service and Christian religious activities we organize for the community."
        breadcrumb="Activities"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-slate-500">
              Loading activities...
            </div>
          }
        >
          <ActivitiesExplorer />
        </Suspense>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Moments from our orphanage care, community food support drives, medical relief outreach, and religious fellowship in Hyderabad.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Stories"
        title="Photo Gallery"
        subtitle="Moments from our social welfare outreach, children's home, and Christian fellowship activities."
        breadcrumb="Gallery"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <GalleryGrid />
      </section>
    </>
  );
}

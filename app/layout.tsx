import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { TRUST_INFO } from "@/lib/trust-data";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${TRUST_INFO.name} | ${TRUST_INFO.tagline}`,
    template: `%s | ${TRUST_INFO.name}`,
  },
  description:
    "Loving Hands Charitable Trust — serving children, widows, elderly, and underprivileged families in Hyderabad with pure compassion, social welfare, and Christian faith.",
  keywords: [
    "Loving Hands Charitable Trust",
    "Hyderabad NGO",
    "Shaikpet Orphanage",
    "Film Nagar Charitable Trust",
    "Christian Charity Hyderabad",
    "Dr. B. Peter",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-foreground selection:bg-sage-tint selection:text-emerald-deep">
        <ScrollToTop />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

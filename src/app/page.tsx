import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import AtAGlance from "@/components/home/AtAGlance";
import BusinessAreas from "@/components/home/BusinessAreas";
import Hero from "@/components/home/Hero";
import { FounderStrip, HomePrinciples, LatestInsights } from "@/components/home/HomeSections";
import { contactHref } from "@/lib/navigation";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: `${site.url}/brand/karislab-mark-512.png`,
  description: site.description,
  ...(site.email && { email: site.email }),
  ...(site.phone && { telephone: site.phone }),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <Hero />
      <AtAGlance />
      <BusinessAreas />
      <HomePrinciples />
      <LatestInsights />
      <FounderStrip />
      <CtaBand
        id="home-cta"
        title="Let's work together"
        text="Tell us about the challenge you're working on, or explore what we're building."
        primary={{ label: "Contact us", href: contactHref }}
        secondary={{ label: "Explore our solutions", href: "/solutions" }}
      />
    </>
  );
}

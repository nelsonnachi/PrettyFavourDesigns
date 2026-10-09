import type { Metadata } from "next";
import { AboutHero } from "@/components/(storefront)/about/about-hero";
import { BrandStory } from "@/components/(storefront)/about/brand-story";
import { BrandValues } from "@/components/(storefront)/about/brand-values";
import { OurJourney } from "@/components/(storefront)/about/our-journey";
import { WhereWeAre } from "@/components/(storefront)/about/where-we-are";
import { FutureVision } from "@/components/(storefront)/about/future-vision";
import { AboutCta } from "@/components/(storefront)/about/about-cta";

/**
 * =========================================================
 * ABOUT PAGE METADATA
 * =========================================================
 */

export const metadata: Metadata = {
  title: "About",

  description:
    "Learn the story behind SHOPPFD, your all-in-one place for everything bags. Discover our values, our journey so far, and where we are headed next.",

  keywords: [
    "About SHOPPFD",
    "SHOPPFD story",
    "bag brand",
    "our journey",
    "brand values",
    "bag store",
  ],

  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <BrandStory />
      <BrandValues />
      <OurJourney />
      <WhereWeAre />
      <FutureVision />
      <AboutCta />
    </main>
  );
}
import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { CoreframeMethod } from "@/components/home/CoreframeMethod";
import { FooterCtaStrip } from "@/components/home/FooterCtaStrip";
import { ProofWall } from "@/components/home/ProofWall";
import { ComparisonTable } from "@/components/home/ComparisonTable";

export const metadata: Metadata = {
  title: { absolute: "COREFRAME — Custom Software & Web Development Agency in Sri Lanka" },
  description:
    "Custom systems for businesses that have outgrown spreadsheets: web apps, client portals, e-commerce, internal tools and websites. Built and operated by COREFRAME, Sri Lanka.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <ProofWall />
      <ComparisonTable />
      <CoreframeMethod />
      <FooterCtaStrip />
    </>
  );
}

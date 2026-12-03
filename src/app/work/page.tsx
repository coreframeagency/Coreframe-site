import type { Metadata } from "next";
import { WorkPageContent } from "@/components/work";
import { getPublishedWork } from "@/lib/work";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work — Custom Systems We Have Built",
  description:
    "Custom systems built by COREFRAME: recruitment platforms, education platforms, logistics and cargo systems, call desk and inventory tools, e-commerce and websites.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getPublishedWork();
  return <WorkPageContent projects={projects} />;
}

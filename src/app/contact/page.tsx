import type { Metadata } from "next";
import { ContactCard } from "@/components/contact";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact — Start a Custom System or Website Project",
  description:
    "Talk to COREFRAME about a custom system, web app or website. Email coreframeagency@gmail.com or DM @coreframe.agency on Instagram. Replies within 24 hours.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactCard />;
}

import type { Metadata } from "next";
import { SystemsPageContent } from "@/components/systems";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Custom System Development — Portals, Payments, Dashboards",
  description:
    "Need a custom system? COREFRAME builds client portals, payments, live dashboards, inventory, bookings, invoicing, CRMs and automations — full-stack, live in weeks.",
  alternates: { canonical: "/systems" },
};

export default function SystemsPage() {
  return <SystemsPageContent />;
}

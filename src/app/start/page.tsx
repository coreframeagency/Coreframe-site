import type { Metadata } from "next";
import { Wordmark } from "@/components/brand/Wordmark";
import { StartForm } from "@/components/start/StartForm";
import "../admin/admin.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Send COREFRAME a project brief for a custom system, web app, portal or website.",
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  return (
    <div className="start-page">
      <div className="start-page__inner">
        <div style={{ marginBottom: 32 }}>
          <Wordmark />
        </div>
        <StartForm />
      </div>
    </div>
  );
}

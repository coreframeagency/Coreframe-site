"use client";

import Link from "next/link";
import ReflectiveCard from "@/components/bits/ReflectiveCard";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

/** Products COREFRAME builds and licenses — separate from client work. */
const APPS = [
  {
    id: "edu-system",
    name: "Edu System",
    status: "Available / White-label licence",
    headline:
      "A tested learning and exam platform for institutes — run under your own name, hosted and operated by us.",
    points: ["Student portal", "Courses and content", "Exams and marking", "Staff admin"],
    cta: { label: "Talk to us", href: "/contact" },
  },
  {
    id: "showtrove",
    name: "Showtrove",
    status: "In development",
    headline:
      "A desktop music and audiobook app that COREFRAME is building and will operate.",
    points: ["Music library and queue", "Audiobook sections", "Background player", "Desktop app"],
    cta: { label: "Talk to us", href: "/contact" },
  },
] as const;

export function AppsSection() {
  return (
    <section className="apps-section" aria-labelledby="apps-title">
      <RevealOnScroll>
        <p className="work-label">COREFRAME Apps</p>
        <h2 id="apps-title" className="apps-section__title">
          Systems we own and operate<span className="apps-section__dot">.</span>
        </h2>
      </RevealOnScroll>

      <div className="apps-grid">
        {APPS.map((app) => (
          <Link
            key={app.id}
            href={app.cta.href}
            className="featured-tile featured-tile--wide"
            aria-label={`${app.name} — ${app.cta.label}`}
            data-cursor="hover"
          >
            <ReflectiveCard
              width="100%"
              height="100%"
              radius={8}
              theme="dark"
              tint="#F5F3EB"
              metalness={0.6}
              roughness={0.45}
              blurStrength={10}
              shine={0.4}
              glare={0.35}
              tiltStrength={4}
              bevel={2}
              intro={false}
              className="featured-tile__card"
            >
              <div className="featured-tile__top">
                <span className="featured-tile__category">{app.status}</span>
              </div>
              <div className="featured-tile__body">
                <h3 className="featured-tile__name">{app.name}</h3>
                <p className="featured-tile__description">{app.headline}</p>
                <ul className="apps-points">
                  {app.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <span className="featured-tile__cta">{app.cta.label} →</span>
              </div>
            </ReflectiveCard>
          </Link>
        ))}
      </div>
    </section>
  );
}

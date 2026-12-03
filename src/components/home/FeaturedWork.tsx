"use client";

import Link from "next/link";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import ReflectiveCard from "@/components/bits/ReflectiveCard";

const PROJECTS = [
  {
    name: "abeyskitchen.com",
    category: "E-commerce",
    year: "2024",
    description: "A full-stack storefront built to convert, manage inventory, and scale.",
  },
  {
    name: "epicielts.live",
    category: "Education / AI",
    year: "2025",
    description: "An AI-integrated learning platform designed for real student outcomes.",
  },
  {
    name: "kiefdot.com",
    category: "Brand & Web",
    year: "2024",
    description: "Brand identity and web presence crafted as one cohesive system.",
  },
] as const;

export function FeaturedWork() {
  return (
    <section className="section">
      <div className="container">
        <RevealOnScroll>
          <p className="work-label">Selected Work</p>
        </RevealOnScroll>

        <RevealOnScroll stagger className="featured-grid">
          {PROJECTS.map((project, index) => (
            <Link
              key={project.name}
              href="/work"
              className={`featured-tile ${index === 0 ? "featured-tile--wide" : ""}`}
              data-cursor="hover"
              aria-label={`${project.name} — ${project.category}`}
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
                tiltStrength={6}
                bevel={2}
                intro={false}
                className="featured-tile__card"
              >
                <div className="featured-tile__top">
                  <span className="featured-tile__category">{project.category}</span>
                  <span className="featured-tile__year">{project.year}</span>
                </div>
                <div className="featured-tile__body">
                  <h3 className="featured-tile__name">{project.name}</h3>
                  <p className="featured-tile__description">{project.description}</p>
                  <span className="featured-tile__cta">View project →</span>
                </div>
              </ReflectiveCard>
            </Link>
          ))}
        </RevealOnScroll>

        <RevealOnScroll>
          <Link href="/work" className="work-view-all">
            View all work →
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}

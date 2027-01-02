"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import InfiniteMenu from "@/components/bits/InfiniteMenu";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { WorkHeader } from "./WorkHeader";
import { ProjectModal } from "./ProjectModal";
import { AppsSection } from "./AppsSection";
import type { Project } from "./projects";

interface WorkPageContentProps {
  projects: Project[];
}

type MenuItem = { image: string; title: string; description: string };

const TILE = 512;

const MONOGRAM_OVERRIDES: Record<string, string> = {
  "epiccampus.live": "Ec",
  "epicceylon.live": "Ey",
  EpicIELTS: "Ei",
};

/** Short line for the menu overlay — first sentence of the headline, capped. */
function shortLine(text: string) {
  const first = text.split(/(?<=\.)\s/)[0] ?? text;
  return first.length > 120 ? `${first.slice(0, 117).trimEnd()}…` : first;
}

/**
 * Draws an on-brand tile for each project (no screenshots to host or load).
 * Core Black field, grid dots, lime category, Tanod monogram closed by a lime period.
 */
function drawTile(project: Project): string {
  const canvas = document.createElement("canvas");
  canvas.width = TILE;
  canvas.height = TILE;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#111111";
  ctx.fillRect(0, 0, TILE, TILE);
  ctx.fillStyle = "#262626";
  for (let x = 32; x < TILE; x += 32) {
    for (let y = 32; y < TILE; y += 32) ctx.fillRect(x - 1, y - 1, 2, 2);
  }
  ctx.strokeStyle = "#1F1F1F";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, TILE - 2, TILE - 2);

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#A6FF00";
  ctx.font = "500 20px Inter, sans-serif";
  ctx.fillText(project.tag.toUpperCase(), 48, 80);

  // Monogram instead of the name — the name already shows beside the tile.
  const base = project.name.replace(/\.(com|live|online|lk|net|org|agency)$/i, "");
  const words = base.split(/[\s-]+/).filter(Boolean);
  // Distinct marks for names whose generated monogram would otherwise match another project.
  const mark =
    MONOGRAM_OVERRIDES[project.name] ??
    (words.length > 1
      ? (words[0][0] + words[1][0]).toUpperCase()
      : base.charAt(0).toUpperCase() + base.charAt(1).toLowerCase());
  ctx.font = "200px Tanod, Inter, sans-serif";
  const markWidth = ctx.measureText(mark).width;
  ctx.fillStyle = "#F5F3EB";
  ctx.fillText(mark, 48, TILE / 2 + 72);
  ctx.fillStyle = "#A6FF00";
  ctx.fillText(".", 48 + markWidth, TILE / 2 + 72);

  ctx.fillStyle = "rgba(245, 243, 235, 0.5)";
  ctx.font = "400 20px Inter, sans-serif";
  ctx.fillText(project.status === "in-development" ? `${project.year} / In development` : project.year, 48, TILE - 56);

  return canvas.toDataURL("image/webp", 0.9);
}

export function WorkPageContent({ projects }: WorkPageContentProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [tiles, setTiles] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    const fonts = document.fonts;
    const ready = fonts
      ? Promise.all([fonts.load("48px Tanod"), fonts.load("500 20px Inter")]).catch(() => [])
      : Promise.resolve([]);
    ready.then(() => {
      if (!cancelled) setTiles(projects.map(drawTile));
    });
    return () => {
      cancelled = true;
    };
  }, [projects]);

  const items: MenuItem[] = useMemo(
    () =>
      tiles.length === projects.length
        ? projects.map((project, i) => ({
            image: tiles[i],
            title: project.name,
            description: shortLine(project.headline),
          }))
        : [],
    [tiles, projects],
  );

  const handleViewDetails = useCallback((project: Project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const openFromMenu = useCallback(
    (_item: MenuItem, index: number) => {
      const project = projects[index];
      if (project) setSelectedProject(project);
    },
    [projects],
  );

  return (
    <div className="work-page">
      <div className="container">
        <WorkHeader />
      </div>

      <section className="work-menu" aria-label="Projects — drag to explore">
        {items.length > 0 && (
          <InfiniteMenu
            items={items}
            count={items.length}
            tileSize={0.66}
            roundness={0.06}
            zoom={1.25}
            autoplay={4}
            grayscale
            dim={0.55}
            theme="dark"
            accentColor="#A6FF00"
            onItemClick={openFromMenu}
          />
        )}
        <p className="work-menu__hint">
          <span className="work-menu__hint-desk">Drag to explore / Click the centre tile for details</span>
          <span className="work-menu__hint-mob">Swipe to explore / Tap for details</span>
        </p>
      </section>

      <div className="container">
        <AppsSection />

        <RevealOnScroll>
          <p className="work-label work-index__label">All projects</p>
        </RevealOnScroll>
        <ul className="work-index">
          {projects.map((project) => (
            <li key={project.id}>
              <button
                type="button"
                className="work-index__row"
                onClick={() => handleViewDetails(project)}
                data-cursor="hover"
              >
                <span className="work-index__name">{project.name}</span>
                <span className="work-index__tag">{project.tag}</span>
                <span className="work-index__year">{project.year}</span>
                <span className="work-index__arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}

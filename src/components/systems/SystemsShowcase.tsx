"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * "Assembly line" — modules of a real client system snap into place one after
 * another, faster than you can read them. The point: we ship a lot, fast.
 */
const MODULES = [
  "Client portal",
  "Payments",
  "Live dashboard",
  "Inventory",
  "Bookings",
  "Invoices + quotes",
  "Staff roles",
  "CMS",
  "WhatsApp alerts",
  "Reports",
  "Multi-language",
  "Admin CRM",
] as const;

const STEP_MS = 320;
const HOLD_MS = 2600;

const SHIPS = ["Websites", "Web apps", "Portals", "E-commerce", "Internal tools", "Automations"] as const;

export function SystemsShowcase() {
  const [built, setBuilt] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setBuilt(MODULES.length);
      return;
    }
    let timer = 0;
    let visible = false;
    let count = 0;

    const tick = () => {
      if (!visible) return;
      if (count < MODULES.length) {
        count += 1;
        setBuilt(count);
        timer = window.setTimeout(tick, STEP_MS);
      } else {
        timer = window.setTimeout(() => {
          count = 0;
          setBuilt(0);
          timer = window.setTimeout(tick, 600);
        }, HOLD_MS);
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) timer = window.setTimeout(tick, 400);
      if (!visible) window.clearTimeout(timer);
    });
    if (rootRef.current) io.observe(rootRef.current);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const done = built === MODULES.length;
  const progress = Math.round((built / MODULES.length) * 100);

  return (
    <div className="systems-v2">
      <header className="systems-v2__head">
        <p className="work-label">Systems</p>
        <h1 className="systems-v2__title">
          You run the business. We ship the system<span className="why__dot">.</span>
        </h1>
        <p className="systems-v2__sub">
          Custom systems for your business — portals, payments, dashboards and automations, built front to
          back and live in weeks.
        </p>
      </header>

      <div ref={rootRef} className={`assembly ${done ? "is-done" : ""}`} aria-hidden="true">
        <div className="assembly__bar">
          <span className="assembly__status">
            <span className="assembly__dot" />
            {done ? "System live" : "Building"}
          </span>
          <span className="assembly__count">
            {String(built).padStart(2, "0")} / {MODULES.length} modules
          </span>
        </div>
        <div className="assembly__track">
          <span className="assembly__fill" style={{ width: `${progress}%` }} />
        </div>
        <ul className="assembly__grid">
          {MODULES.map((name, i) => (
            <li
              key={name}
              className={`assembly__tile ${i < built ? "is-live" : ""} ${i === built - 1 && !done ? "is-new" : ""}`}
            >
              <span className="assembly__tile-mark">{i < built ? "✓" : String(i + 1).padStart(2, "0")}</span>
              <span className="assembly__tile-name">{name}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="sr-only">
        We build client portals, payments, live dashboards, inventory, bookings, invoices and quotes, staff
        roles, CMS, WhatsApp alerts, reports, multi-language interfaces and admin CRMs.
      </p>

      <ul className="systems-v2__ships" aria-label="What we ship">
        {SHIPS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <Link href="/contact" className="custom-dev" data-cursor="hover">
        <span className="custom-dev__label">Custom development</span>
        <span className="custom-dev__title">
          Something not on the list? Tell us what you need built<span className="why__dot">.</span>
        </span>
        <span className="custom-dev__cta">Talk to us →</span>
      </Link>
    </div>
  );
}

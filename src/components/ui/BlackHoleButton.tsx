"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

interface BlackHoleButtonProps {
  href: string;
  children: React.ReactNode;
  /** Pull radius in px — how far away the cursor starts getting dragged in. */
  reach?: number;
}

/**
 * A CTA that behaves like a black hole: the custom cursor (see CustomCursor)
 * is pulled into it, spiralling and shrinking past the event horizon.
 * The accretion ring spins faster and brighter as the cursor gets closer.
 */
export function BlackHoleButton({ href, children, reach = 260 }: BlackHoleButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let target = 0;
    let level = 0;

    const tick = () => {
      frame = 0;
      level += (target - level) * 0.12;
      el.style.setProperty("--g", level.toFixed(3));
      if (Math.abs(target - level) > 0.002) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce) return;
      const r = el.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const t = Math.max(0, 1 - d / reach);
      target = t * t;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reach]);

  return (
    <Link ref={ref} href={href} className="black-hole" data-gravity={reach}>
      <span className="black-hole__disk" aria-hidden="true" />
      <span className="black-hole__core">
        <span className="black-hole__label">{children}</span>
      </span>
    </Link>
  );
}

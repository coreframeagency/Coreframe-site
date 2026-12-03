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

    const aim = (cx: number, cy: number) => {
      const r = el.getBoundingClientRect();
      const d = Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2));
      const t = Math.max(0, 1 - d / reach);
      target = t * t;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce) return;
      touching = false;
      aim(e.clientX, e.clientY);
    };
    const onTouch = (e: TouchEvent) => {
      if (reduce) return;
      const t = e.touches[0];
      if (!t) return;
      touching = true;
      aim(t.clientX, t.clientY);
    };
    const onTouchEnd = () => {
      touching = false;
      target = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Touch screens have no hover, so the hole breathes on its own while it is on screen.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let touching = false;
    let onScreen = false;
    let breathe = 0;
    const loop = (now: number) => {
      breathe = 0;
      if (!touching) {
        target = 0.3 + 0.22 * Math.sin(now / 900);
        level += (target - level) * 0.12;
        el.style.setProperty("--g", level.toFixed(3));
      }
      if (onScreen) breathe = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver((entries) => {
      onScreen = entries.some((x) => x.isIntersecting);
      if (coarse && !reduce && onScreen && !breathe) breathe = requestAnimationFrame(loop);
    });
    io.observe(el);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      io.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(breathe);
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

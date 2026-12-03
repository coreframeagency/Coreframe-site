"use client";

import { useEffect, useRef } from "react";

/**
 * Lag-free custom cursor.
 * - Position is written straight to `transform` (GPU-composited) once per frame via rAF.
 * - No React state on mousemove: hover/visible flags toggle classes directly, only when they change.
 * - No CSS transition on position, so the cursor never trails the pointer.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Only hide the native cursor where a mouse exists; touch screens still get the ring (see touch handlers).
    if (isFinePointer) document.body.classList.add("has-custom-cursor");

    let x = 0;
    let y = 0;
    let frame = 0;
    let visible = false;
    let hovering = false;

    const inner = cursor.querySelector<HTMLElement>(".custom-cursor__inner");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let swirl = 0;
    let lastTime = 0;

    /**
     * Black-hole CTAs ([data-gravity]) bend the cursor toward their centre.
     * Inside the pull radius the cursor spirals inward and shrinks; once it is
     * over the button it falls in completely.
     */
    function render(now = performance.now()) {
      frame = 0;
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;
      let px = x;
      let py = y;
      let pull = 0;

      if (!reduceMotion) {
        const holes = document.querySelectorAll<HTMLElement>("[data-gravity]");
        for (const hole of holes) {
          const r = hole.getBoundingClientRect();
          const reach = Number(hole.dataset.gravity) || 240;
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const d = Math.hypot(x - cx, y - cy);
          if (d >= reach) continue;
          const inside = Math.abs(x - cx) < r.width / 2 && Math.abs(y - cy) < r.height / 2;
          const t = 1 - d / reach;
          const p = inside ? 1 : t * t * 0.85;
          if (p <= pull) continue;
          pull = p;
          swirl += dt * (1 + pull * 6);
          const angle = pull * 1.4 + swirl * pull;
          const vx = (x - cx) * (1 - pull);
          const vy = (y - cy) * (1 - pull);
          px = cx + vx * Math.cos(angle) - vy * Math.sin(angle);
          py = cy + vx * Math.sin(angle) + vy * Math.cos(angle);
        }
      }

      cursor!.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
      if (inner) {
        inner.style.transform = pull > 0.01 ? `scale(${(1 - pull * 0.85).toFixed(3)}) rotate(${(swirl * 220).toFixed(1)}deg)` : "";
      }
      cursor!.classList.toggle("is-falling", pull > 0.01);
      // Keep animating while something is pulling, so the spiral keeps turning.
      if (pull > 0.01) frame = requestAnimationFrame(render);
      else lastTime = 0;
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(render);

      if (!visible) {
        visible = true;
        cursor!.classList.add("is-visible");
      }

      const target = event.target as Element | null;
      const isInteractive = Boolean(target?.closest?.("a, button, [data-cursor='hover']"));
      cursor!.classList.toggle("is-view", Boolean(target?.closest?.("[data-cursor='hover']")));
      if (isInteractive !== hovering) {
        hovering = isInteractive;
        cursor!.classList.toggle("is-hovering", hovering);
      }
    }

    function onLeave() {
      visible = false;
      hovering = false;
      cursor!.classList.remove("is-visible", "is-hovering");
    }

    /**
     * Touch: the ring appears under the finger while it is down, pulses on tap,
     * and is pulled into black-hole CTAs exactly like the mouse cursor.
     * Touch events are passive, so scrolling is never blocked.
     */
    let touchHide = 0;
    function touchAt(event: TouchEvent, tap: boolean) {
      const t = event.touches[0] ?? event.changedTouches[0];
      if (!t) return;
      window.clearTimeout(touchHide);
      x = t.clientX;
      y = t.clientY;
      if (!visible) {
        visible = true;
        cursor!.classList.add("is-visible");
      }
      if (tap) {
        cursor!.classList.remove("is-tap");
        void cursor!.offsetWidth;
        cursor!.classList.add("is-tap");
      }
      const target = document.elementFromPoint(x, y);
      const isInteractive = Boolean(target?.closest?.("a, button, [data-cursor='hover']"));
      cursor!.classList.toggle("is-hovering", isInteractive);
      if (!frame) frame = requestAnimationFrame(render);
    }
    const onTouchStart = (e: TouchEvent) => touchAt(e, true);
    const onTouchMove = (e: TouchEvent) => touchAt(e, false);
    const onTouchEnd = () => {
      window.clearTimeout(touchHide);
      touchHide = window.setTimeout(() => {
        visible = false;
        hovering = false;
        cursor!.classList.remove("is-visible", "is-hovering", "is-tap");
      }, 450);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.body.classList.remove("has-custom-cursor");
      window.clearTimeout(touchHide);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <div className="custom-cursor__inner">
        <span className="custom-cursor__ring" />
        <span className="custom-cursor__dot" />
        <span className="custom-cursor__label">VIEW →</span>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import PillNav from "@/components/bits/PillNav";
import { NAV_LINKS } from "@/lib/navigation";

const ITEMS = NAV_LINKS.map(({ href, label }) => ({ href, label }));

// Brand overrides for the component's default (grey-purple) palette.
const BRAND_VARS = {
  "--pn-surface": "rgba(11, 11, 11, 0.72)",
  "--pn-solid": "#0B0B0B",
  "--pn-edge": "rgba(245, 243, 235, 0.08)",
  "--pn-rim": "rgba(245, 243, 235, 0.06)",
  "--pn-shadow": "0 16px 32px -16px rgba(0, 0, 0, 0.8)",
  "--pn-ring": "rgba(166, 255, 0, 0.7)",
  "--pn-row-hover": "rgba(245, 243, 235, 0.06)",
} as React.CSSProperties;

export function Nav() {
  const pathname = usePathname();
  const active = ITEMS.find((item) => pathname.startsWith(item.href))?.href ?? "";

  return (
    <header className="site-nav" style={{ height: "var(--nav-height)" }}>
      <div className="container site-nav__inner">
        <PillNav
          logo="/co-mark.png"
          logoAlt="COREFRAME — Home"
          logoHref="/"
          items={ITEMS}
          activeHref={active}
          linkComponent={Link}
          theme="dark"
          layout="split"
          size="md"
          surface="glass"
          itemStyle="plain"
          hoverEffect="fill"
          indicator="dot"
          highlightColor="#A6FF00"
          highlightTextColor="#0B0B0B"
          textColor="#F5F3EB"
          ariaLabel="Primary navigation"
          className="site-nav__pill"
          style={BRAND_VARS}
        />
      </div>
    </header>
  );
}

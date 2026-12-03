import { Wordmark } from "@/components/brand/Wordmark";
import { getSiteSettings } from "@/lib/site-settings";
import { SOCIAL_LINKS } from "@/lib/social-links";
import type { AvailabilityStatus } from "@prisma/client";

const EMAIL = "coreframeagency@gmail.com";

const AVAILABILITY: Record<string, { label: string; tone: "open" | "limited" | "full" }> = {
  OPEN: { label: "Taking new projects", tone: "open" },
  LIMITED: { label: "Limited availability", tone: "limited" },
  FULL: { label: "Fully booked this quarter", tone: "full" },
};

export async function Footer() {
  const year = new Date().getFullYear();
  let settings = { availability: "OPEN" as AvailabilityStatus };
  try {
    settings = await getSiteSettings();
  } catch {
    // database not available during build
  }
  const status = AVAILABILITY[settings.availability] ?? AVAILABILITY.OPEN;
  const links = [
    ...SOCIAL_LINKS.filter((link) => !link.placeholder).map((link) => ({
      label: link.label.charAt(0) + link.label.slice(1).toLowerCase(),
      href: link.href,
      external: true,
    })),
    { label: "Email", href: `mailto:${EMAIL}`, external: false },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-bar">
          <div className="footer-bar__brand">
            <Wordmark />
            <p className="text-tagline">
              SYSTEMS <span className="slash">/</span> STRATEGY <span className="slash">/</span> DESIGN
            </p>
            <p className="footer-bar__about">
              Custom software, web apps and websites — built in Sri Lanka for clients worldwide.
            </p>
          </div>

          <nav className="footer-pills" aria-label="Contact and social">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="footer-pills__item"
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="footer-pills__fill" aria-hidden="true" />
                <span className="footer-pills__label">{link.label}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-meta">
          <span className={`footer-status footer-status--${status.tone}`}>
            <span className="footer-status__dot" aria-hidden="true" />
            {status.label} / Replies within 24 hours
          </span>
          <p className="footer-meta__copy">
            &copy; {year} COREFRAME. <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

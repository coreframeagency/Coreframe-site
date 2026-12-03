import Image from "next/image";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

/**
 * Client testimonials. Real quotes only.
 * To add one: copy an entry. `logo` is a file in /public/clients/ (SVG or PNG,
 * transparent background works best). Leave it out and the client's initials show instead.
 */
type Testimonial = {
  lead: string;
  highlight: string;
  client: string;
  role: string;
  initials: string;
  logo?: string;
  url?: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    lead: "COREFRAME didn't just build a site — they rebuilt how our campus operates.",
    highlight: "Students enrol, pay, and access everything in one place now.",
    client: "epiccampus.live",
    role: "Education Platform",
    initials: "EC",
    url: "https://epiccampus.live",
  },
  {
    lead: "First agency we worked with that understood logistics before they touched a design tool.",
    highlight: "The result speaks for itself.",
    client: "raicurujp.com",
    role: "Logistics / Japan",
    initials: "RC",
    url: "https://raicurujp.com",
  },
];

export function ProofWall() {
  return (
    <section className="section proof-wall-section">
      <div className="container">
        <RevealOnScroll>
          <p className="work-label">What clients say</p>
          <h2 className="proof-wall__title">
            Operators, in their words<span className="proof-wall__dot">.</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll stagger className="proof-wall__grid">
          {TESTIMONIALS.map((item) => (
            <figure key={item.client} className="proof-wall__card">
              <div className="proof-wall__logo" aria-hidden={item.logo ? undefined : true}>
                {item.logo ? (
                  <Image src={item.logo} alt={`${item.client} logo`} width={96} height={48} />
                ) : (
                  <span>{item.initials}</span>
                )}
              </div>
              <blockquote className="proof-wall__quote">
                <p>
                  {item.lead} <span className="proof-wall__highlight">{item.highlight}</span>
                </p>
              </blockquote>
              <figcaption className="proof-wall__client">
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noreferrer" className="proof-wall__name">
                    {item.client}
                  </a>
                ) : (
                  <span className="proof-wall__name">{item.client}</span>
                )}
                <span className="proof-wall__role">{item.role}</span>
              </figcaption>
            </figure>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}

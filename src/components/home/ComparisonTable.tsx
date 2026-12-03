import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const ROWS = [
  { feature: "Architecture", them: "Template-based", us: "Built from scratch" },
  { feature: "Scope", them: "Frontend only", us: "Front to back" },
  { feature: "After launch", them: "Handoff and gone", us: "We operate it with you" },
  { feature: "Starting point", them: "Design-first", us: "Systems-first" },
  { feature: "Payment", them: "Full upfront", us: "40 / 35 / 25 by milestone" },
] as const;

export function ComparisonTable() {
  return (
    <section className="section why-section">
      <div className="container">
        <RevealOnScroll>
          <p className="work-label">Why COREFRAME</p>
          <h2 className="why__title">
            Most agencies hand off. We operate<span className="why__dot">.</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll className="why">
          <div className="why__head" aria-hidden="true">
            <span />
            <span className="why__col why__col--them">Template agencies</span>
            <span className="why__col why__col--us">
              coreframe<span className="why__dot">.</span>
            </span>
          </div>
          <dl className="why__rows">
            {ROWS.map((row) => (
              <div key={row.feature} className="why__row">
                <dt className="why__feature">{row.feature}</dt>
                <dd className="why__them">
                  <span className="why__mark" aria-label="Template agencies:">✕</span>
                  {row.them}
                </dd>
                <dd className="why__us">
                  <span className="why__mark why__mark--yes" aria-label="COREFRAME:">✓</span>
                  {row.us}
                </dd>
              </div>
            ))}
          </dl>
        </RevealOnScroll>
      </div>
    </section>
  );
}

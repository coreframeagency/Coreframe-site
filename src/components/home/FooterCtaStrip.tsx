import { Reveal } from "@/components/ui/Reveal";
import { BlackHoleButton } from "@/components/ui/BlackHoleButton";

export function FooterCtaStrip() {
  return (
    <section className="footer-cta">
      <div className="container">
        <Reveal>
          <h2 className="footer-cta__heading">
            Ready to fix your systems<span className="why__dot">?</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className="footer-cta__hole">
            <BlackHoleButton href="/contact">Book us →</BlackHoleButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

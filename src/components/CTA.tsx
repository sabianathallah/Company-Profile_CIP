import { Container } from "@/components/Container";
import { IconArrowUpRight } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { site } from "@/data/content";

export default function CTA() {
  const whatsappNumber = site.phone.replace(/[^+\d]/g, "").replace("+", "");
  const whatsappMessage = encodeURIComponent("Hello PT Citra Investama Palapa, I would like to discuss investment opportunities.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="section">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-stroke/20 bg-card px-8 py-12 text-ink shadow-soft shadow-halo md:px-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(199,163,90,0.22),transparent_55%)] animate-pulseGlow" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-accent">Ready to partner</p>
                <h2 className="mt-3 text-3xl font-display md:text-4xl">
                  Build exceptional companies with a hands-on venture capital partner.
                </h2>
                <p className="mt-4 max-w-xl text-sm text-ink/70">
                  Contact our team to begin a focused discussion.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  WhatsApp us
                  <IconArrowUpRight className="h-4 w-4" />
                </a>
                {site.email ? (
                  <a
                    href={`mailto:${site.email}`}
                    className="btn-secondary"
                  >
                    Send email
                  </a>
                ) : null}
              </div>
            </div>
            <p className="relative mt-6 text-xs uppercase tracking-[0.28em] text-ink/60">
              Long-term partnership | Disciplined execution | Strategic support
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

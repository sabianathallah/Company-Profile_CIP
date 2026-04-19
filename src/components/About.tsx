import { Container } from "@/components/Container";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="about" className="relative bg-[#0d1220] text-white">
      <Container className="relative py-24 md:py-32">
        <Reveal>
          <div className="max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-white/40" aria-hidden />
              <p className="text-xs uppercase tracking-[0.4em] text-white/80">About</p>
            </div>
            <h2 className="mt-5 text-4xl font-display leading-[1.08] text-white md:text-5xl">
              Venture capital with disciplined, hands-on support for sustainable growth.
            </h2>
            <p className="mt-5 text-base text-white/80 md:text-lg">
              We focus on investing in high-potential companies with a hands-on approach, disciplined
              governance, and strategic support that enables healthy growth.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">Vision</h3>
              <p className="mt-3 text-sm text-white/80">
                To be the preferred investment partner for high-potential companies with rigorous governance standards.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border-t border-white/10 pt-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">Mission</h3>
              <p className="mt-3 text-sm text-white/80">
                Supporting growth through capital, networks, and disciplined strategic execution.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

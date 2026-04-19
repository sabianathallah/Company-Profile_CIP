import { Container } from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const principles = [
  {
    title: "Long-term alignment",
    description: "Patient capital with shared objectives and clear accountability."
  },
  {
    title: "Disciplined governance",
    description: "Structured oversight and transparent decision-making."
  },
  {
    title: "Strategic support",
    description: "Hands-on assistance where it materially improves execution."
  },
  {
    title: "Selective partnership",
    description: "We engage with founders who value integrity and long-term value creation."
  }
];

export default function InvestmentPhilosophy() {
  return (
    <section id="philosophy" className="section scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Philosophy"
          title="Principled, long-term investing."
          subtitle="Our approach prioritizes governance, alignment, and disciplined execution."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {principles.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <div
                className={`glass group relative overflow-hidden rounded-[28px] p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/30${
                  index % 2 === 1 ? " md:translate-y-4" : ""
                }`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(199,163,90,0.16),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(221,193,130,0.35),transparent_70%)] opacity-70" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-stroke/30 bg-card/70 text-xs font-semibold tracking-[0.28em] text-ink">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.35em] text-muted">Principle</p>
                      <h3 className="mt-2 text-xl font-display text-ink">{item.title}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

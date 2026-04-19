import { Container } from "@/components/Container";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

const steps = [
  {
    title: "Introductory discussion",
    description: "A concise conversation to understand the business and objectives."
  },
  {
    title: "Assessment and alignment",
    description: "Review of fundamentals, governance readiness, and strategic fit."
  },
  {
    title: "Investment committee",
    description: "Structured review and decision based on clear criteria."
  },
  {
    title: "Term finalization",
    description: "Documentation and closing with defined milestones and responsibilities."
  }
];

export default function InvestmentProcess() {
  return (
    <section id="process" className="section scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Process"
          title="A clear, structured investment process."
          subtitle="Each step is designed for clarity and mutual fit."
        />

        <div className="mt-12">
          <div className="relative">
            <div className="pointer-events-none absolute left-6 right-6 top-7 hidden h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent lg:block" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.05}>
                  <div
                    className="process-card flex h-full flex-col"
                    style={{
                      animationDelay: `${index * 0.4}s`,
                      animationDuration: `${9 + index}s`
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="process-step">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.35em] text-muted">
                        Step
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-display text-ink">{step.title}</h3>
                    <p className="mt-3 text-sm text-muted">{step.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

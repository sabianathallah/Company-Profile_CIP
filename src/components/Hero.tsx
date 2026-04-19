import { Container } from "@/components/Container";
import Reveal from "@/components/Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-sand">
      <div className="row-bg-wrap absolute inset-0" data-bg-animation="none">
        <div className="inner-wrap using-image absolute inset-0">
          <div
            className="row-bg using-image absolute inset-0 opacity-75"
            style={{
              backgroundImage: "url('/hero/hero-abstract.svg')",
              backgroundPosition: "left top",
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover"
            }}
          />
        </div>
        <div className="row-bg-overlay absolute inset-0 bg-[linear-gradient(140deg,rgba(7,14,26,0.92),rgba(7,14,26,0.52))]" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(199,163,90,0.28),transparent_55%)]" />
      <Container className="relative z-10 py-28 pb-40 md:py-36 md:pb-48">
        <Reveal>
          <div className="navbar-light max-w-3xl">
            <h1 className="text-5xl font-display leading-[1.05] text-sand md:text-6xl xl:text-7xl">
              PT Citra Investama Palapa
            </h1>
          </div>
        </Reveal>
      </Container>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 text-sand">
        <svg
          className="h-20 w-full md:h-24"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 20c180 80 360 80 540 40 180-40 360-40 660 20v60H0z"
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
}

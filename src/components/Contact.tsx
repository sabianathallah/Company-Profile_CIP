import { Container } from "@/components/Container";
import { IconMail, IconPhone, IconPin } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/content";

export default function Contact() {
  const phoneHref = `tel:${site.phone.replace(/[^+\d]/g, "")}`;
  const whatsappNumber = site.phone.replace(/[^+\d]/g, "").replace("+", "");
  const hasEmail = Boolean(site.email);
  const whatsappMessage = encodeURIComponent(
    "Hello PT Citra Investama Palapa, I would like to discuss investment opportunities."
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="contact" className="section scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Contact the investment team at PT Citra Investama Palapa"
          subtitle="Please reach out to discuss potential collaboration."
        />

        <div className="mt-10 flex justify-center">
          <Reveal>
            <div className="glass w-full max-w-3xl rounded-[32px] p-9">
              <h3 className="text-2xl font-display text-ink">Contact us</h3>
              <p className="mt-3 text-sm text-muted">
                Discuss investment opportunities or strategic partnerships with our team.
              </p>
              <div className={`mt-6 grid gap-3 ${hasEmail ? "sm:grid-cols-2" : ""}`}>
                <a
                  className="btn-primary w-full"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact via WhatsApp
                </a>
                {hasEmail ? (
                  <a className="btn-secondary w-full" href={`mailto:${site.email}`}>
                    Send email
                  </a>
                ) : null}
              </div>
              <div className="mt-6 space-y-4 text-sm text-muted">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stroke/30 text-ink">
                    <IconPhone className="h-5 w-5" aria-hidden />
                  </span>
                  <a className="text-ink" href={phoneHref}>
                    {site.phone}
                  </a>
                </div>
                {hasEmail ? (
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stroke/30 text-ink">
                      <IconMail className="h-5 w-5" aria-hidden />
                    </span>
                    <a className="text-ink" href={`mailto:${site.email}`}>
                      {site.email}
                    </a>
                  </div>
                ) : null}
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-stroke/30 text-ink">
                    <IconPin className="h-5 w-5" aria-hidden />
                  </span>
                  <span>{site.address}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

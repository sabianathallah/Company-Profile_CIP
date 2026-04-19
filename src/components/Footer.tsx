import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/Container";
import { navLinks, site } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-stroke/20 py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <Link href="#top" className="flex items-center">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-stroke/20 bg-white/5 shadow-soft">
              <Image
                src="/portraits/logo.svg"
                alt="PT Citra Investama Palapa"
                width={120}
                height={60}
                className="h-10 w-auto"
              />
            </span>
          </Link>
          <div>
            <p className="text-lg font-display text-ink">{site.name}</p>
            <p className="mt-2 max-w-md text-sm text-muted">{site.address}</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-4 text-[13px] font-medium tracking-[0.12em] text-muted">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>

      </Container>

      <Container className="mt-8 text-xs text-muted">
        <p>Copyright {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </Container>
    </footer>
  );
}

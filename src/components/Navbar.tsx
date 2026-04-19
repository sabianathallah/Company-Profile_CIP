"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { navLinks, site } from "@/data/content";
import { Container } from "@/components/Container";
import { IconArrowUpRight, IconClose, IconMenu } from "@/components/Icons";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const whatsappNumber = site.phone.replace(/[^+\d]/g, "").replace("+", "");
  const whatsappMessage = encodeURIComponent("Hello PT Citra Investama Palapa, I would like to discuss investment opportunities.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <header className="navbar-light fixed top-0 left-0 right-0 z-50 bg-transparent">
      <a href="#main-content" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Container className="flex items-center justify-between py-5">
        <Link href="#top" className="flex items-center">
          <span className="flex items-center justify-center overflow-hidden rounded-xl shadow-soft">
            <Image
              src="/portraits/logo.svg"
              alt="PT Citra Investama Palapa"
              width={200}
              height={96}
              className="h-10 w-auto md:h-12"
              priority
            />
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] font-medium tracking-[0.12em] text-sand/80 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-sand"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={whatsappLink} className="btn-outline-light" target="_blank" rel="noreferrer">
            WhatsApp
            <IconArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-sand/80 transition hover:text-sand"
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      <div className={cn("md:hidden overflow-hidden transition-all", open ? "max-h-[420px]" : "max-h-0")}>
        <Container className="flex flex-col gap-4 bg-ink/90 py-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-white/15 bg-ink/70 px-4 py-2 text-[13px] font-medium tracking-[0.12em] text-sand/80 transition hover:text-sand"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={whatsappLink}
            className="btn-outline-light"
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
          >
            WhatsApp
            <IconArrowUpRight className="h-4 w-4" />
          </a>
        </Container>
      </div>
    </header>
  );
}

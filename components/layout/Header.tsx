"use client";

import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Logo from "@/components/ui/Logo";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/15 bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 md:px-8">
        <Logo />

        <nav
          className="hidden items-center gap-5 lg:flex xl:gap-7"
          aria-label="ניווט ראשי"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm text-cream/90 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#availability" className="px-5 py-2.5 text-sm">
            בדיקת זמינות
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="פתיחת תפריט ניווט"
          className="flex flex-col gap-1.5 p-2 lg:hidden"
        >
          <span className="h-0.5 w-6 bg-gold" />
          <span className="h-0.5 w-6 bg-gold" />
          <span className="h-0.5 w-6 bg-gold" />
        </button>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}

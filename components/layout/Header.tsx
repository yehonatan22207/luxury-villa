"use client";

import { useState } from "react";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/10 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a href="#hero" className="text-lg md:text-xl tracking-[0.25em] text-gold">
          {SITE_NAME}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="ניווט ראשי">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-cream/90 hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="#availability">בדיקת זמינות</Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="פתיחת תפריט ניווט"
          className="flex flex-col gap-1.5 p-2 md:hidden"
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

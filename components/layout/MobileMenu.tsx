"use client";

import { useEffect, useRef } from "react";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import Button from "@/components/ui/Button";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-background/98 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label={`תפריט ניווט - ${SITE_NAME}`}
    >
      <div ref={panelRef} className="flex h-full flex-col p-6">
        <div className="mb-10 flex items-center justify-between">
          <span className="text-xl text-gold tracking-widest">{SITE_NAME}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="סגירת תפריט"
            className="text-2xl text-cream"
          >
            ✕
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-6" aria-label="ניווט ראשי">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="text-2xl text-cream hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Button href="#availability" onClick={onClose} className="w-full">
          בדיקת זמינות
        </Button>
      </div>
    </div>
  );
}

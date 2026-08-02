"use client";

import { FormEvent, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { PRICING_PACKAGES } from "@/lib/constants";
import type { PricingPackage } from "@/lib/types";

export default function Pricing() {
  const [selectedPackage, setSelectedPackage] = useState<PricingPackage | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function closeModal() {
    setSelectedPackage(null);
    setIsSubmitted(false);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // TODO: כאן יש לחבר בעתיד קריאה אמיתית ל-API של הזמנות.
    // כרגע זו פעולת דמו מקומית בלבד, ואינה מבצעת תשלום או הזמנה אמיתית.
    setIsSubmitted(true);
  }

  return (
    <section id="pricing" className="px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <SectionHeading eyebrow="מחירים" title="בחרו את משך השהייה" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PRICING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col items-center gap-6 rounded-sm border bg-surface p-8 text-center ${
                pkg.highlight ? "border-gold" : "border-gold/20"
              }`}
            >
              <h3 className="text-xl text-cream">{pkg.name}</h3>
              <div className="flex flex-col">
                <span className="text-4xl md:text-5xl text-gold">
                  {pkg.price.toLocaleString("he-IL")} ₪
                </span>
                <span className="text-sm text-muted">{pkg.unit}</span>
              </div>
              <Button onClick={() => setSelectedPackage(pkg)} className="w-full">
                בחירת החבילה
              </Button>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedPackage)}
        onClose={closeModal}
        title={selectedPackage ? `הזמנת חבילה: ${selectedPackage.name}` : ""}
      >
        {selectedPackage && !isSubmitted && (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <p className="text-lg text-gold">
              {selectedPackage.price.toLocaleString("he-IL")} ₪{" "}
              <span className="text-sm text-muted">({selectedPackage.unit})</span>
            </p>

            <div className="flex flex-col gap-2">
              <label htmlFor="modal-checkIn" className="text-sm text-muted">
                תאריך הגעה
              </label>
              <input
                id="modal-checkIn"
                type="date"
                required
                className="rounded-sm border border-gold/30 bg-background px-4 py-2.5 text-cream focus:border-gold"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="modal-guests" className="text-sm text-muted">
                מספר אורחים
              </label>
              <input
                id="modal-guests"
                type="number"
                min={1}
                max={30}
                required
                className="rounded-sm border border-gold/30 bg-background px-4 py-2.5 text-cream focus:border-gold"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="modal-name" className="text-sm text-muted">
                שם מלא
              </label>
              <input
                id="modal-name"
                type="text"
                required
                className="rounded-sm border border-gold/30 bg-background px-4 py-2.5 text-cream focus:border-gold"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="modal-phone" className="text-sm text-muted">
                טלפון
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                className="rounded-sm border border-gold/30 bg-background px-4 py-2.5 text-cream focus:border-gold"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="modal-email" className="text-sm text-muted">
                אימייל
              </label>
              <input
                id="modal-email"
                type="email"
                required
                className="rounded-sm border border-gold/30 bg-background px-4 py-2.5 text-cream focus:border-gold"
              />
            </div>

            <Button type="submit" className="mt-2 w-full">
              המשך להזמנה
            </Button>

            <p className="text-xs text-muted">
              המחיר הסופי והזמינות כפופים לאישור ולתאריכים שנבחרו.
            </p>
          </form>
        )}

        {selectedPackage && isSubmitted && (
          <div role="status" className="flex flex-col gap-3 text-center">
            <p className="text-cream">
              הפנייה עבור חבילת &quot;{selectedPackage.name}&quot; נשלחה בהצלחה.
            </p>
            <p className="text-sm text-muted">
              המחיר הסופי והזמינות כפופים לאישור ולתאריכים שנבחרו. ניצור איתכם
              קשר בהקדם.
            </p>
            <Button onClick={closeModal} variant="secondary">
              סגירה
            </Button>
          </div>
        )}
      </Modal>
    </section>
  );
}

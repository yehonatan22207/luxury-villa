"use client";

import { FormEvent, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { PRICING_PACKAGES } from "@/lib/constants";
import type { PricingPackage } from "@/lib/types";
import {
  validatePackageForm,
  hasErrors as hasFormErrors,
  type PackageFormData,
  type PackageFormErrors,
} from "@/lib/validation";
import { buildPackageMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const initialPackageForm: PackageFormData = {
  checkIn: "",
  guests: 1,
  fullName: "",
  phone: "",
  email: "",
};

const fieldClasses =
  "w-full rounded-lg border border-gold/25 bg-black/40 px-4 py-2.5 text-sm text-cream focus:border-gold";

function blockInvalidNumberKeys(e: React.KeyboardEvent<HTMLInputElement>) {
  if (["e", "E", "+", "-", "."].includes(e.key)) {
    e.preventDefault();
  }
}

export default function Pricing() {
  const [selectedPackage, setSelectedPackage] = useState<PricingPackage | null>(null);
  const [formData, setFormData] = useState<PackageFormData>(initialPackageForm);
  const [errors, setErrors] = useState<PackageFormErrors>({});
  const [isReady, setIsReady] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  function closeModal() {
    setSelectedPackage(null);
    setIsReady(false);
    setErrors({});
    setFormData(initialPackageForm);
  }

  function handleChange<K extends keyof PackageFormData>(field: K, value: PackageFormData[K]) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleGuestsChange(raw: string) {
    if (raw === "") {
      handleChange("guests", 0);
      return;
    }
    const parsed = parseInt(raw, 10);
    handleChange("guests", Number.isNaN(parsed) ? 0 : parsed);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selectedPackage) return;

    const validationErrors = validatePackageForm(formData);
    setErrors(validationErrors);

    if (hasFormErrors(validationErrors)) {
      setIsReady(false);
      return;
    }

    // TODO: כאן יש לחבר בעתיד קריאה אמיתית ל-API/מסד נתונים/שירות אימייל
    // להזמנות בפועל. כרגע הבקשה נשלחת רק דרך קישור וואטסאפ, ואינה מבצעת
    // תשלום או הזמנה אמיתית.
    const message = buildPackageMessage(selectedPackage, formData);
    const url = buildWhatsAppUrl(message);
    setWaUrl(url);
    setIsReady(true);
    window.open(url, "_blank", "noopener,noreferrer");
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
              className={`flex flex-col items-center gap-6 rounded-2xl border bg-surface p-8 text-center shadow-lg shadow-black/30 ${
                pkg.highlight ? "border-gold" : "border-gold/25"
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
        {selectedPackage && (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {isReady && (
              <div role="status" className="rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-cream">
                הבקשה מוכנה להישלח בוואטסאפ. נפתח עבורכם חלון עם הודעה מוכנה
                מראש - יש ללחוץ &quot;שליחה&quot; בתוך וואטסאפ כדי להשלים את
                הפנייה.{" "}
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline text-gold">
                  לא נפתח? לחצו כאן
                </a>
              </div>
            )}

            <p className="text-lg text-gold">
              {selectedPackage.price.toLocaleString("he-IL")} ₪{" "}
              <span className="text-sm text-muted">({selectedPackage.unit})</span>
            </p>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="modal-checkIn" className="text-xs text-muted">
                תאריך הגעה
              </label>
              <input
                id="modal-checkIn"
                type="date"
                value={formData.checkIn}
                onChange={(e) => handleChange("checkIn", e.target.value)}
                className={fieldClasses}
                aria-invalid={Boolean(errors.checkIn)}
                aria-describedby={errors.checkIn ? "modal-checkIn-error" : undefined}
              />
              {errors.checkIn && (
                <span id="modal-checkIn-error" className="text-xs text-red-400">
                  {errors.checkIn}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="modal-guests" className="text-xs text-muted">
                מספר אורחים (1-30)
              </label>
              <input
                id="modal-guests"
                type="number"
                inputMode="numeric"
                step={1}
                min={1}
                max={30}
                value={formData.guests === 0 ? "" : formData.guests}
                onChange={(e) => handleGuestsChange(e.target.value)}
                onKeyDown={blockInvalidNumberKeys}
                className={fieldClasses}
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={errors.guests ? "modal-guests-error" : undefined}
              />
              {errors.guests && (
                <span id="modal-guests-error" className="text-xs text-red-400">
                  {errors.guests}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="modal-name" className="text-xs text-muted">
                שם מלא
              </label>
              <input
                id="modal-name"
                type="text"
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className={fieldClasses}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "modal-name-error" : undefined}
              />
              {errors.fullName && (
                <span id="modal-name-error" className="text-xs text-red-400">
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="modal-phone" className="text-xs text-muted">
                טלפון
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className={fieldClasses}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "modal-phone-error" : undefined}
              />
              {errors.phone && (
                <span id="modal-phone-error" className="text-xs text-red-400">
                  {errors.phone}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="modal-email" className="text-xs text-muted">
                אימייל
              </label>
              <input
                id="modal-email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className={fieldClasses}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "modal-email-error" : undefined}
              />
              {errors.email && (
                <span id="modal-email-error" className="text-xs text-red-400">
                  {errors.email}
                </span>
              )}
            </div>

            <Button type="submit" className="mt-2 w-full">
              המשך להזמנה בוואטסאפ
            </Button>

            <p className="text-xs text-muted">
              המחיר הסופי והזמינות כפופים לאישור ולתאריכים שנבחרו.
            </p>
          </form>
        )}
      </Modal>
    </section>
  );
}

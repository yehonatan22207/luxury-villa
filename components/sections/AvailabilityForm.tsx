"use client";

import { FormEvent, useState } from "react";
import type { AvailabilityFormData, AvailabilityFormErrors } from "@/lib/types";
import { hasErrors, validateAvailabilityForm } from "@/lib/validation";
import Button from "@/components/ui/Button";

const initialData: AvailabilityFormData = {
  checkIn: "",
  checkOut: "",
  guests: 1,
  fullName: "",
  phone: "",
  email: "",
};

export default function AvailabilityForm() {
  const [formData, setFormData] = useState<AvailabilityFormData>(initialData);
  const [errors, setErrors] = useState<AvailabilityFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange<K extends keyof AvailabilityFormData>(
    field: K,
    value: AvailabilityFormData[K]
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validateAvailabilityForm(formData);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) {
      setIsSubmitted(false);
      return;
    }

    // TODO: כאן יש לחבר בעתיד קריאה אמיתית ל-API של בדיקת זמינות/הזמנות.
    // לדוגמה: await fetch(process.env.BOOKING_API_URL, { method: "POST", body: JSON.stringify(formData) })
    // כרגע זו פעולת דמו מקומית בלבד, ואינה שולחת מידע לשום שרת.
    console.log("Availability request (demo only):", formData);

    setIsSubmitted(true);
    setFormData(initialData);
  }

  return (
    <section
      id="availability"
      className="border-t border-gold/10 bg-surface px-4 py-20 md:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <span className="text-sm tracking-[0.3em] text-gold uppercase">
            זמינות
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl text-cream">
            בדיקת זמינות
          </h2>
          <div className="hairline mx-auto mt-4 w-24" />
        </div>

        {isSubmitted && (
          <div
            role="status"
            className="mb-8 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-center text-cream"
          >
            הפנייה נשלחה בהצלחה. ניצור איתכם קשר בהקדם לגבי הזמינות.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="checkIn" className="text-sm text-muted">
              תאריך הגעה
            </label>
            <input
              id="checkIn"
              type="date"
              value={formData.checkIn}
              onChange={(e) => handleChange("checkIn", e.target.value)}
              className="rounded-sm border border-gold/30 bg-background px-4 py-3 text-cream focus:border-gold"
              aria-invalid={Boolean(errors.checkIn)}
              aria-describedby={errors.checkIn ? "checkIn-error" : undefined}
            />
            {errors.checkIn && (
              <span id="checkIn-error" className="text-sm text-red-400">
                {errors.checkIn}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="checkOut" className="text-sm text-muted">
              תאריך עזיבה
            </label>
            <input
              id="checkOut"
              type="date"
              value={formData.checkOut}
              onChange={(e) => handleChange("checkOut", e.target.value)}
              className="rounded-sm border border-gold/30 bg-background px-4 py-3 text-cream focus:border-gold"
              aria-invalid={Boolean(errors.checkOut)}
              aria-describedby={errors.checkOut ? "checkOut-error" : undefined}
            />
            {errors.checkOut && (
              <span id="checkOut-error" className="text-sm text-red-400">
                {errors.checkOut}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="guests" className="text-sm text-muted">
              מספר אורחים (1-30)
            </label>
            <input
              id="guests"
              type="number"
              min={1}
              max={30}
              value={formData.guests}
              onChange={(e) => handleChange("guests", Number(e.target.value))}
              className="rounded-sm border border-gold/30 bg-background px-4 py-3 text-cream focus:border-gold"
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={errors.guests ? "guests-error" : undefined}
            />
            {errors.guests && (
              <span id="guests-error" className="text-sm text-red-400">
                {errors.guests}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="fullName" className="text-sm text-muted">
              שם מלא
            </label>
            <input
              id="fullName"
              type="text"
              value={formData.fullName}
              onChange={(e) => handleChange("fullName", e.target.value)}
              className="rounded-sm border border-gold/30 bg-background px-4 py-3 text-cream focus:border-gold"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
            {errors.fullName && (
              <span id="fullName-error" className="text-sm text-red-400">
                {errors.fullName}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-sm text-muted">
              טלפון
            </label>
            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className="rounded-sm border border-gold/30 bg-background px-4 py-3 text-cream focus:border-gold"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <span id="phone-error" className="text-sm text-red-400">
                {errors.phone}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm text-muted">
              אימייל
            </label>
            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className="rounded-sm border border-gold/30 bg-background px-4 py-3 text-cream focus:border-gold"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span id="email-error" className="text-sm text-red-400">
                {errors.email}
              </span>
            )}
          </div>

          <div className="sm:col-span-2 mt-2">
            <Button type="submit" className="w-full">
              בדקו זמינות עכשיו
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

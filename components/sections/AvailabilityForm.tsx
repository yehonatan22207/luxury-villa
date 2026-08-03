"use client";

import { FormEvent, useState } from "react";
import type { AvailabilityFormData, AvailabilityFormErrors } from "@/lib/types";
import { hasErrors, validateAvailabilityForm } from "@/lib/validation";
import { buildAvailabilityMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import Button from "@/components/ui/Button";

const initialData: AvailabilityFormData = {
  checkIn: "",
  checkOut: "",
  guests: 1,
  fullName: "",
  phone: "",
  email: "",
};

const fieldClasses =
  "w-full rounded-lg border border-gold/25 bg-black/40 px-4 py-3 text-sm text-cream placeholder:text-muted focus:border-gold";

function blockInvalidNumberKeys(e: React.KeyboardEvent<HTMLInputElement>) {
  if (["e", "E", "+", "-", "."].includes(e.key)) {
    e.preventDefault();
  }
}

/**
 * טופס בדיקת הזמינות. רכיב טופס בלבד (ללא עטיפת section/כותרת) כדי שניתן
 * יהיה להטמיע אותו בכל מקום - כרגע הוא מוטמע בתוך כרטיס בתוך ה-Hero.
 */
export default function AvailabilityForm() {
  const [formData, setFormData] = useState<AvailabilityFormData>(initialData);
  const [errors, setErrors] = useState<AvailabilityFormErrors>({});
  const [isReady, setIsReady] = useState(false);
  const [waUrl, setWaUrl] = useState("");

  function handleChange<K extends keyof AvailabilityFormData>(
    field: K,
    value: AvailabilityFormData[K]
  ) {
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
    const validationErrors = validateAvailabilityForm(formData);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) {
      setIsReady(false);
      return;
    }

    // TODO: כאן יש לחבר בעתיד קריאה אמיתית ל-API/מסד נתונים/שירות אימייל,
    // לדוגמה: await fetch(process.env.BOOKING_API_URL, { method: "POST", body: JSON.stringify(formData) })
    // כרגע הבקשה נשלחת רק דרך קישור וואטסאפ, ואינה נשמרת בשום שרת.
    const message = buildAvailabilityMessage(formData);
    const url = buildWhatsAppUrl(message);
    setWaUrl(url);
    setIsReady(true);

    // פתיחת וואטסאפ מתבצעת בתוך פעולת המשתמש (לחיצה על הכפתור), כדי שהדפדפן
    // לא יחסום את הפתיחה כפופ-אפ. ה-rel="noopener noreferrer" מיושם דרך features.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {isReady && (
        <div role="status" className="rounded-lg border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-cream">
          הבקשה מוכנה להישלח בוואטסאפ. נפתח עבורכם חלון עם הודעה מוכנה מראש -
          יש ללחוץ &quot;שליחה&quot; בתוך וואטסאפ כדי להשלים את הפנייה.{" "}
          <a href={waUrl} target="_blank" rel="noopener noreferrer" className="underline text-gold">
            לא נפתח? לחצו כאן
          </a>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="checkIn" className="text-xs text-muted">
            תאריך הגעה
          </label>
          <input
            id="checkIn"
            type="date"
            value={formData.checkIn}
            onChange={(e) => handleChange("checkIn", e.target.value)}
            className={fieldClasses}
            aria-invalid={Boolean(errors.checkIn)}
            aria-describedby={errors.checkIn ? "checkIn-error" : undefined}
          />
          {errors.checkIn && (
            <span id="checkIn-error" className="text-xs text-red-400">
              {errors.checkIn}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="checkOut" className="text-xs text-muted">
            תאריך עזיבה
          </label>
          <input
            id="checkOut"
            type="date"
            value={formData.checkOut}
            onChange={(e) => handleChange("checkOut", e.target.value)}
            className={fieldClasses}
            aria-invalid={Boolean(errors.checkOut)}
            aria-describedby={errors.checkOut ? "checkOut-error" : undefined}
          />
          {errors.checkOut && (
            <span id="checkOut-error" className="text-xs text-red-400">
              {errors.checkOut}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="guests" className="text-xs text-muted">
          מספר אורחים (1-30)
        </label>
        <input
          id="guests"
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
          aria-describedby={errors.guests ? "guests-error" : undefined}
        />
        {errors.guests && (
          <span id="guests-error" className="text-xs text-red-400">
            {errors.guests}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="fullName" className="text-xs text-muted">
          שם מלא
        </label>
        <input
          id="fullName"
          type="text"
          value={formData.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          className={fieldClasses}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
        {errors.fullName && (
          <span id="fullName-error" className="text-xs text-red-400">
            {errors.fullName}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="phone" className="text-xs text-muted">
          טלפון
        </label>
        <input
          id="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          className={fieldClasses}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone && (
          <span id="phone-error" className="text-xs text-red-400">
            {errors.phone}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-xs text-muted">
          אימייל
        </label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className={fieldClasses}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <span id="email-error" className="text-xs text-red-400">
            {errors.email}
          </span>
        )}
      </div>

      <Button type="submit" className="mt-2 w-full">
        בדקו זמינות עכשיו
      </Button>
    </form>
  );
}

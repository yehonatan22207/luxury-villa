import type { AvailabilityFormData, PricingPackage } from "./types";

// מספר הוואטסאפ הרשמי של העסק. כל קישורי הוואטסאפ באתר משתמשים במספר הזה.
export const WHATSAPP_NUMBER = "972547199551";

/**
 * בונה קישור wa.me תקין עם הודעה מקודדת (encodeURIComponent).
 * חשוב: פתיחת הקישור רק מכינה הודעה בתוך וואטסאפ - המשתמש עדיין
 * חייב ללחוץ "שליחה" בתוך וואטסאפ בעצמו. שום הודעה לא נשלחת אוטומטית.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGenericMessage(): string {
  return "שלום, אשמח לקבל פרטים נוספים על הווילה בצפון.";
}

export function buildAvailabilityMessage(data: AvailabilityFormData): string {
  const lines = [
    "היי, אשמח לבדוק זמינות לווילה בצפון:",
    `תאריך הגעה: ${data.checkIn || "לא צוין"}`,
    `תאריך עזיבה: ${data.checkOut || "לא צוין"}`,
    `מספר אורחים: ${data.guests || "לא צוין"}`,
    `שם מלא: ${data.fullName || "לא צוין"}`,
    `טלפון: ${data.phone || "לא צוין"}`,
    `אימייל: ${data.email || "לא צוין"}`,
  ];
  return lines.join("\n");
}

export interface PackageFormData {
  checkIn: string;
  guests: number;
  fullName: string;
  phone: string;
  email: string;
}

export function buildPackageMessage(
  pkg: PricingPackage,
  data: PackageFormData
): string {
  const lines = [
    `היי, אשמח להזמין את חבילת "${pkg.name}" (${pkg.price.toLocaleString(
      "he-IL"
    )} ₪, ${pkg.unit}):`,
    `תאריך הגעה: ${data.checkIn || "לא צוין"}`,
    `מספר אורחים: ${data.guests || "לא צוין"}`,
    `שם מלא: ${data.fullName || "לא צוין"}`,
    `טלפון: ${data.phone || "לא צוין"}`,
    `אימייל: ${data.email || "לא צוין"}`,
  ];
  return lines.join("\n");
}

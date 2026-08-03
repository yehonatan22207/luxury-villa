import { CONTACT_PLACEHOLDERS, SITE_NAME } from "@/lib/constants";
import { buildGenericMessage, buildWhatsAppUrl, WHATSAPP_NUMBER } from "@/lib/whatsapp";

const displayNumber = `0${WHATSAPP_NUMBER.slice(3)}`.replace(
  /(\d{3})(\d{3})(\d{4})/,
  "$1-$2-$3"
);

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-gold/15 bg-surface px-4 py-12 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between">
        <div className="flex flex-col gap-3">
          <span className="text-xl tracking-[0.25em] text-gold">{SITE_NAME}</span>
          <p className="max-w-xs text-sm text-muted">
            וילת יוקרה להשכרה, {CONTACT_PLACEHOLDERS.region}.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-muted">
          <span className="text-cream">יצירת קשר</span>
          <span>טלפון: {CONTACT_PLACEHOLDERS.phone}</span>
          <a
            href={buildWhatsAppUrl(buildGenericMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-gold"
          >
            וואטסאפ: {displayNumber}
          </a>
          <span>אימייל: {CONTACT_PLACEHOLDERS.email}</span>
        </div>

        <div className="flex flex-col gap-2 text-sm text-muted">
          <span className="text-cream">מידע</span>
          <a href="#" className="hover:text-gold transition-colors">
            תנאי שימוש
          </a>
          <a href="#" className="hover:text-gold transition-colors">
            מדיניות פרטיות
          </a>
          <a href="#" className="hover:text-gold transition-colors">
            מדיניות ביטול
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-gold/10 pt-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} {SITE_NAME}. כל הזכויות שמורות.
      </div>
    </footer>
  );
}

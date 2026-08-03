import SectionHeading from "@/components/ui/SectionHeading";

/**
 * אזור ביקורות - מוסתר כברירת מחדל ואינו מיובא ב-app/page.tsx.
 *
 * לפי הנחיית הפרויקט: אין להמציא ביקורות אמיתיות.
 * כל התוכן כאן הוא לדוגמה בלבד ומסומן בבירור ככזה.
 *
 * כדי להציג את האזור בעתיד עם ביקורות אמיתיות:
 * 1. יש להחליף את מערך EXAMPLE_REVIEWS למטה בביקורות אמיתיות של אורחים.
 * 2. יש לייבא ולהוסיף <Reviews /> בתוך app/page.tsx במיקום הרצוי.
 */

const EXAMPLE_REVIEWS = [
  {
    name: "ביקורת לדוגמה",
    text: "כאן יופיע תוכן ביקורת אמיתית של אורח, לאחר קבלת אישור לפרסום.",
  },
  {
    name: "ביקורת לדוגמה",
    text: "כאן יופיע תוכן ביקורת אמיתית של אורח, לאחר קבלת אישור לפרסום.",
  },
  {
    name: "ביקורת לדוגמה",
    text: "כאן יופיע תוכן ביקורת אמיתית של אורח, לאחר קבלת אישור לפרסום.",
  },
];

export default function Reviews() {
  return (
    <section className="px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <SectionHeading eyebrow="ביקורות" title="מה אורחים אומרים" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXAMPLE_REVIEWS.map((review, i) => (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-2xl border border-dashed border-gold/40 bg-surface p-6"
            >
              <span className="text-xs uppercase tracking-widest text-gold">
                {review.name}
              </span>
              <p className="text-sm text-muted">{review.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

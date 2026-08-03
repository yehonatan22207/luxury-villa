import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-2xl border border-gold/40 shadow-lg shadow-black/30 bg-surface px-6 py-16 text-center">
        <h2 className="text-3xl md:text-4xl text-cream text-balance">
          כבר מדמיינים את כל הקבוצה יחד?
        </h2>
        <p className="max-w-xl text-muted">
          בדקו זמינות לתאריכים שלכם וקבלו את כל פרטי ההזמנה.
        </p>
        <Button href="#availability">בדיקת זמינות</Button>
      </div>
    </section>
  );
}

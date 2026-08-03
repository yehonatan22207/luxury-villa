import SectionHeading from "@/components/ui/SectionHeading";

const reasons = [
  { title: "מקום אחד לכל הקבוצה", description: "כולם תחת קורת גג אחת, בלי לפצל לכמה יחידות." },
  { title: "פרטיות בכל חדר", description: "מקלחת ושירותים פרטיים בכל אחת מהסוויטות." },
  { title: "חוויית אירוח יוקרתית", description: "עיצוב, נוחות ורמת גימור של מלון בוטיק." },
  { title: "בדיקת זמינות פשוטה", description: "טופס קצר ותשובה מהירה לגבי התאריכים שלכם." },
];

export default function WhyUs() {
  return (
    <section className="border-t border-gold/10 bg-surface px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <SectionHeading eyebrow="למה אנחנו" title="למה לבחור בווילה נורת'" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex flex-col gap-3 rounded-2xl border border-gold/25 shadow-lg shadow-black/20 bg-background p-6 text-center"
            >
              <h3 className="text-lg text-gold">{reason.title}</h3>
              <p className="text-sm text-muted">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

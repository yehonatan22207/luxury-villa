import SectionHeading from "@/components/ui/SectionHeading";

const highlights = [
  "פרטיות בכל חדר",
  "מרחבים משותפים לקבוצה",
  "התאמה למשפחות ולקבוצות",
  "מיקום בצפון",
  "שילוב של נוף, נוחות ואירוח יוקרתי",
];

export default function About() {
  return (
    <section id="about" className="px-4 py-20 md:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10">
        <SectionHeading eyebrow="הווילה" title="מרחב פרטי לקבוצה שלכם" />

        <p className="max-w-3xl text-center text-lg leading-relaxed text-cream/90">
          מרחב פרטי שנבנה במיוחד עבור קבוצות שרוצות להיות יחד, בלי להתפשר על
          פרטיות, נוחות ורמת אירוח גבוהה.
        </p>

        <ul className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-2xl border border-gold/25 shadow-lg shadow-black/20 bg-surface px-5 py-4 text-cream/90"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import Button from "@/components/ui/Button";

const benefits = [
  "עד 30 אורחים",
  "8 חדרים",
  "בריכה פרטית",
  "ג'קוזי",
  "נוף לצפון",
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24"
    >
      <Image
        src="/images/hero.jpg"
        alt="וילה יוקרתית בצפון הארץ עם בריכה ונוף פתוח"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center">
        <span className="text-sm tracking-[0.35em] text-gold uppercase animate-fadeUp">
          {"VILLA NORTH"}
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl text-cream text-balance animate-fadeUp [animation-delay:100ms]">
          החופשה הפרטית שלכם בצפון מתחילה כאן
        </h1>

        <p className="max-w-2xl text-lg md:text-xl text-muted animate-fadeUp [animation-delay:200ms]">
          וילה יוקרתית לעד 30 אורחים, עם 8 סוויטות פרטיות, בריכה, ג'קוזי ונוף
          בלתי נשכח
        </p>

        <div className="flex flex-col gap-4 sm:flex-row animate-fadeUp [animation-delay:300ms]">
          <Button href="#availability">בדיקת זמינות</Button>
          <Button href="#pricing" variant="secondary">
            צפייה במחירים
          </Button>
        </div>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-cream/90 animate-fadeUp [animation-delay:400ms]">
          {benefits.map((benefit, i) => (
            <li key={benefit} className="flex items-center gap-6">
              <span>{benefit}</span>
              {i < benefits.length - 1 && (
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Image from "next/image";
import Button from "@/components/ui/Button";
import AvailabilityForm from "@/components/sections/AvailabilityForm";
import AmenityIcon from "@/components/ui/AmenityIcon";
import type { AmenityItem } from "@/lib/types";

const benefits: { label: string; icon: AmenityItem["icon"] }[] = [
  { label: "נוף לצפון", icon: "view" },
  { label: "ג'קוזי", icon: "jacuzzi" },
  { label: "בריכה פרטית", icon: "pool" },
  { label: "8 חדרים", icon: "rooms" },
  { label: "עד 30 אורחים", icon: "guests" },
];

export default function Hero() {
  return (
    <section id="hero" className="relative w-full overflow-hidden pt-20">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="וילה יוקרתית בצפון הארץ עם בריכה ונוף פתוח בשעת בין ערביים"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/20 to-background/70" />
      </div>

      {/* dir="ltr" הופך את מיקום שני העמודים בכוונה: הטופס תמיד בצד ימין
          והטקסט תמיד בצד שמאל, לפי דרישת העיצוב - גם שהעמוד כולו RTL. */}
      <div
        dir="ltr"
        className="relative z-10 mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-7xl flex-col items-center justify-center gap-10 px-4 py-16 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8 lg:py-24"
      >
        <div dir="rtl" className="flex w-full max-w-xl flex-col items-start gap-6 text-right">
          <h1 className="text-4xl leading-[1.15] text-balance sm:text-5xl lg:text-6xl">
            <span className="block text-white">החופשה הפרטית</span>
            <span className="block text-gold">שלכם בצפון מתחילה כאן</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            וילה יוקרתית לעד 30 אורחים, עם 8 סוויטות פרטיות, בריכה, ג&apos;קוזי
            ונוף בלתי נשכח
          </p>

          <div className="flex w-full flex-col gap-4 sm:flex-row sm:w-auto">
            <Button href="#availability" className="w-full sm:w-auto">
              בדיקת זמינות
            </Button>
            <Button href="#pricing" variant="secondary" className="w-full sm:w-auto">
              צפייה במחירים
            </Button>
          </div>

          <ul className="mt-2 flex w-full flex-wrap items-start gap-x-7 gap-y-5">
            {benefits.map((benefit) => (
              <li key={benefit.label} className="flex flex-col items-center gap-2">
                <AmenityIcon icon={benefit.icon} />
                <span className="whitespace-nowrap text-xs text-cream/90 sm:text-sm">
                  {benefit.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          id="availability"
          className="w-full max-w-md scroll-mt-24 rounded-2xl border border-gold/40 bg-surface/95 p-6 shadow-2xl shadow-black/50 backdrop-blur-sm sm:p-8"
        >
          <h2 dir="rtl" className="mb-6 text-center text-xl text-gold sm:text-2xl">
            בדיקת זמינות
          </h2>
          <div dir="rtl">
            <AvailabilityForm />
          </div>
        </div>
      </div>
    </section>
  );
}

import SectionHeading from "@/components/ui/SectionHeading";
import AmenityIcon from "@/components/ui/AmenityIcon";
import type { AmenityItem } from "@/lib/types";

const stats: { value: string; label: string; icon: AmenityItem["icon"] }[] = [
  { value: "נוף פתוח", label: "לגליל ולטבע", icon: "view" },
  { value: "ג'קוזי מפנק", label: "חוויה מרגיעה", icon: "jacuzzi" },
  { value: "בריכה פרטית", label: "בריכה מושלמת", icon: "pool" },
  { value: "8 מקלחות ושירותים", label: "בכל חדר", icon: "bath" },
  { value: "8 חדרי שינה", label: "סוויטות יוקרתיות", icon: "rooms" },
  { value: "עד 30 אורחים", label: "מתאים לקבוצות גדולות", icon: "guests" },
];

export default function VillaStats() {
  return (
    <section className="px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <SectionHeading
            eyebrow="הווילה במספרים"
            title="כל מה שצריך לחופשה מושלמת"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.value}
              className="flex flex-col items-center gap-3 rounded-2xl border border-gold/25 bg-surface px-4 py-8 text-center shadow-lg shadow-black/20"
            >
              <AmenityIcon icon={stat.icon} />
              <span className="text-sm font-semibold text-cream">{stat.value}</span>
              <span className="text-xs text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

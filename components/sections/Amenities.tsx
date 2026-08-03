import SectionHeading from "@/components/ui/SectionHeading";
import AmenityIcon from "@/components/ui/AmenityIcon";
import { AMENITIES } from "@/lib/constants";

export default function Amenities() {
  return (
    <section id="amenities" className="px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <SectionHeading eyebrow="מתקנים" title="כל מה שהקבוצה צריכה" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((amenity) => (
            <div
              key={amenity.id}
              className="flex flex-col items-start gap-3 rounded-2xl border border-gold/25 shadow-lg shadow-black/20 bg-surface p-6"
            >
              <AmenityIcon icon={amenity.icon} />
              <h3 className="text-lg text-cream">{amenity.title}</h3>
              <p className="text-sm text-muted">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { ROOMS } from "@/lib/constants";

export default function Rooms() {
  return (
    <section id="rooms" className="border-t border-gold/10 bg-surface px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <SectionHeading eyebrow="לינה" title="8 סוויטות פרטיות" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ROOMS.map((room) => (
            <div
              key={room.id}
              className="group overflow-hidden rounded-2xl border border-gold/25 shadow-lg shadow-black/20 bg-background"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={room.image}
                  alt={`${room.title} בווילה - חדר שינה פרטי עם מקלחת ושירותים`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-2 p-5">
                <h3 className="text-lg text-gold">{room.title}</h3>
                <ul className="flex flex-col gap-1 text-sm text-muted">
                  {room.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

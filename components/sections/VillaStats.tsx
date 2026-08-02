import { VILLA_STATS } from "@/lib/constants";

export default function VillaStats() {
  return (
    <section className="px-4 py-20 md:px-8" aria-labelledby="stats-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="stats-heading" className="sr-only">
          הווילה במספרים
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {VILLA_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2 rounded-sm border border-gold/15 bg-surface px-4 py-8 text-center"
            >
              <span className="text-3xl md:text-4xl text-gold">{stat.value}</span>
              <span className="text-sm text-muted">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const items = [
  { label: "תהליך הזמנה פשוט", icon: "check" as const },
  { label: "8 חדרים פרטיים", icon: "rooms" as const },
  { label: "אירוח עד 30 אורחים", icon: "guests" as const },
];

const iconPaths: Record<"check" | "rooms" | "guests", string> = {
  check: "M5 13l4 4L19 7",
  rooms: "M4 21V9l8-6 8 6v12M9 21v-7h6v7",
  guests:
    "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 21c0-3.3 3.1-6 7-6s7 2.7 7 6M13 15.5c3.3.3 6 2.8 6 5.5",
};

export default function TrustBar() {
  return (
    <div className="border-y border-gold/15 bg-surface py-6">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4">
        {items.map((item, i) => (
          <div key={item.label} className="flex items-center gap-3">
            {i > 0 && <span className="hidden h-6 w-px bg-gold/25 sm:block" aria-hidden="true" />}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5 text-gold"
              aria-hidden="true"
            >
              <path d={iconPaths[item.icon]} />
            </svg>
            <span className="whitespace-nowrap text-sm text-cream/90">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

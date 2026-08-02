import type { AmenityItem } from "@/lib/types";

const iconPaths: Record<AmenityItem["icon"], string> = {
  pool: "M3 17c1.5-1.5 3-1.5 4.5 0s3 1.5 4.5 0 3-1.5 4.5 0 3 1.5 4.5 0M3 12h18M6 7l1.5-3h9L18 7",
  jacuzzi: "M4 14a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3H4v-3ZM6 12V9a2 2 0 1 1 4 0M14 12V9a2 2 0 1 1 4 0M4 20h16",
  view: "M3 17l5-6 4 4 5-7 4 5M3 20h18",
  rooms: "M4 21V9l8-6 8 6v12M9 21v-7h6v7",
  bath: "M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM7 12V6a2 2 0 0 1 3.2-1.6M4 21h16",
  guests: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 21c0-3.3 3.1-6 7-6s7 2.7 7 6M13 15.5c3.3.3 6 2.8 6 5.5",
  group: "M4 21c0-3.3 3.1-6 7-6s7 2.7 7 6M11 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM19 21c-.2-1.8-1-3.3-2.3-4.4",
};

export default function AmenityIcon({ icon }: { icon: AmenityItem["icon"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8 text-gold"
      aria-hidden="true"
    >
      <path d={iconPaths[icon]} />
    </svg>
  );
}

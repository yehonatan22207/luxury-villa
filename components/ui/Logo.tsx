import { SITE_NAME } from "@/lib/constants";

export default function Logo() {
  return (
    <a href="#hero" className="flex flex-col items-center gap-0.5" aria-label={`${SITE_NAME} - חזרה לראש הדף`}>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4 text-gold"
        aria-hidden="true"
      >
        <path d="M2 8.5 6 11l3.2-5.2L12 10l2.8-4.2L18 11l4-2.5-1.6 9.5H3.6L2 8.5Zm2.1 11h15.8v1.5H4.1V19.5Z" />
      </svg>
      <span className="text-base md:text-lg font-semibold tracking-[0.25em] text-gold whitespace-nowrap">
        {SITE_NAME}
      </span>
      <span className="hidden items-center gap-2 text-[10px] tracking-widest text-muted whitespace-nowrap sm:flex">
        <span className="h-px w-3 bg-gold/50" />
        חופשה פרטית בצפון
        <span className="h-px w-3 bg-gold/50" />
      </span>
    </a>
  );
}

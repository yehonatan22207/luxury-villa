interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "right";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: Props) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-right";

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="text-sm tracking-[0.3em] text-gold uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl text-cream text-balance">{title}</h2>
      {description && (
        <p className="max-w-2xl text-muted text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
      <div className="hairline w-24" />
    </div>
  );
}

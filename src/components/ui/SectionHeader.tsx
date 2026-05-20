interface SectionHeaderProps {
  overline?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeader({
  overline,
  title,
  align = "left",
  dark = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`${alignClass} mb-8 md:mb-10`}>
      {overline && (
        <p
          className={`mb-1 text-xs font-medium uppercase tracking-[0.12em] ${
            dark ? "text-gold" : "text-evergreen/70"
          }`}
        >
          {overline}
        </p>
      )}
      <h2
        className={`font-serif text-2xl font-semibold tracking-tight md:text-3xl ${
          dark ? "text-ivory" : "text-evergreen"
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

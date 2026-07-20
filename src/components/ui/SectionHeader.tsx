import { cn } from "@/utils/cn";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "section-header",
        `section-header--${align}`,
        className,
      )}
    >
      {eyebrow ? (
        <span className="section-header__eyebrow">{eyebrow}</span>
      ) : null}

      <h2 className="section-header__title">{title}</h2>

      {description ? (
        <p className="section-header__description">{description}</p>
      ) : null}
    </header>
  );
}
import { cn } from "@/utils/cn";

interface LogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

export function Logo({
  variant = "light",
  compact = false,
  className,
}: LogoProps) {
  return (
    <span
      className={cn(
        "brand-logo",
        `brand-logo--${variant}`,
        compact && "brand-logo--compact",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        className="brand-logo__mark"
        fill="none"
        viewBox="0 0 52 52"
      >
        <path
          d="M7 8h35L30.7 21.2H17.9L7 8Z"
          fill="currentColor"
        />

        <path
          d="M18.2 18.5 30 31.8 20.8 44H7l12.7-15.2-8.3-10.3h6.8Z"
          fill="currentColor"
          opacity=".96"
        />

        <path
          d="m34.1 23.8 11 12.6L39 44H22.5l11.6-20.2Z"
          fill="var(--brand-logo-accent)"
        />

        <circle
          cx="30.4"
          cy="31.7"
          fill="var(--brand-logo-background)"
          r="4.2"
        />
      </svg>

      {!compact ? (
        <span className="brand-logo__text">
          <strong>Zelvia</strong>
          <small>Controle de Pragas</small>
        </span>
      ) : null}
    </span>
  );
}
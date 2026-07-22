export type OperationalIconName =
  | "inspect"
  | "entry"
  | "repeat"
  | "prevent"
  | "contact"
  | "plan"
  | "service"
  | "care";

interface OperationalIconProps {
  type: OperationalIconName;
  className?: string;
  title?: string;
}

export function OperationalIcon({
  type,
  className,
  title,
}: OperationalIconProps) {
  const accessibilityProps = title
    ? {
        role: "img" as const,
        "aria-label": title,
      }
    : {
        "aria-hidden": true as const,
      };

  return (
    <svg
      {...accessibilityProps}
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      {type === "inspect" ? (
        <>
          <circle
            cx="10.2"
            cy="10.2"
            r="5.4"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          <path
            d="m14.2 14.2 5.1 5.1M8.1 10.4l1.4 1.4 3-3.2"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}

      {type === "entry" ? (
        <>
          <path
            d="M5 20V5.8c0-.7.5-1.3 1.2-1.3h10.4c.7 0 1.2.6 1.2 1.3V20"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          <path
            d="M3 20h18M14.2 12h.1M18 8.3h2.5M18 11.7h2.5M18 15.1h2.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}

      {type === "repeat" ? (
        <>
          <path
            d="M19.3 8.6A7.6 7.6 0 0 0 6.2 5.8L4.5 7.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />

          <path
            d="M4.5 4.2v3.3h3.3M4.7 15.4a7.6 7.6 0 0 0 13.1 2.8l1.7-1.7"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />

          <path
            d="M19.5 19.8v-3.3h-3.3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}

      {type === "prevent" ? (
        <>
          <path
            d="M12 3.5 19 6.3v5.6c0 4.4-2.7 7.9-7 9.6-4.3-1.7-7-5.2-7-9.6V6.3L12 3.5Z"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />

          <path
            d="m8.7 12 2.1 2.1 4.5-5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}

      {type === "contact" ? (
        <>
          <path
            d="M5.2 5.2h13.6v10.1H9l-3.8 3v-13Z"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />

          <path
            d="M8.3 9h7.4M8.3 12h4.8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}

      {type === "plan" ? (
        <>
          <rect
            height="15"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
            width="13"
            x="5.5"
            y="5.5"
          />

          <path
            d="M9 3.5v4M15 3.5v4M8.7 11h6.6M8.7 14.5h4.4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}

      {type === "service" ? (
        <>
          <path
            d="M4.5 19.5 9 15m5.8-5.8 4.7-4.7M8.4 6.2l9.4 9.4M6.1 4 4 6.1l2.8 2.8 2.1-2.1L6.1 4Zm11.8 11.1-2.1 2.1 2.1 2.8L20 17.9l-2.1-2.8Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}

      {type === "care" ? (
        <>
          <path
            d="M12 20.3S4.8 16.1 4.8 10.1A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7.2 2.1c0 6-7.2 10.2-7.2 10.2Z"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />

          <path
            d="M9 12h6M12 9v6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </>
      ) : null}
    </svg>
  );
}
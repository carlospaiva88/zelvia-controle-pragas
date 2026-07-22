export type PestIconName =
  | "cockroach"
  | "ant"
  | "termite"
  | "rodent"
  | "flea"
  | "tick";

interface PestIconProps {
  type: PestIconName;
  className?: string;
  title?: string;
}

export function PestIcon({
  type,
  className,
  title,
}: PestIconProps) {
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
      {type === "cockroach" ? (
        <>
          <ellipse
            cx="12"
            cy="13.3"
            rx="4.1"
            ry="6.1"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <path
            d="M9.4 8.4 7 4.7M14.6 8.4 17 4.7M8.2 10.2 4.1 8.1M7.9 13.2H3.6M8.3 16.1l-4 2.2M15.8 10.2l4.1-2.1M16.1 13.2h4.3M15.7 16.1l4 2.2M12 7.4v11.8M9.6 11h4.8M9.2 14.8h5.6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.45"
          />
        </>
      ) : null}

      {type === "ant" ? (
        <>
          <circle
            cx="7.1"
            cy="12.2"
            r="2"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <circle
            cx="12"
            cy="12"
            r="2.3"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <circle
            cx="17.2"
            cy="11.8"
            r="2.7"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <path
            d="M5.8 10.7 3.5 7.8M5.3 12.4H2.4M5.8 14l-2.4 2.7M10.8 9.9 9 6.5M10.5 14.1 8.7 17.5M13.4 9.9l1.8-3.4M13.6 14.1l1.9 3.4M18.5 9.4l1.6-2.6M19.4 10.8l2.3-.8"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.45"
          />
        </>
      ) : null}

      {type === "termite" ? (
        <>
          <ellipse
            cx="12"
            cy="13.4"
            rx="2.7"
            ry="5.2"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <circle
            cx="12"
            cy="6.5"
            r="1.8"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <path
            d="M10.7 5.2 8.6 3.3M13.3 5.2l2.1-1.9M10 9.2C7 6.8 4.6 7.1 3.3 9.4c2.5 1.5 4.8 2.8 7.1 4.1M14 9.2c3-2.4 5.4-2.1 6.7.2-2.5 1.5-4.8 2.8-7.1 4.1M10.1 14.4l-4.4 4M13.9 14.4l4.4 4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.45"
          />
        </>
      ) : null}

      {type === "rodent" ? (
        <>
          <ellipse
            cx="11.3"
            cy="13.6"
            rx="6.2"
            ry="4.5"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <circle
            cx="16.8"
            cy="11.4"
            r="3.1"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <circle
            cx="16.4"
            cy="7.8"
            r="1.7"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <circle
            cx="18"
            cy="10.8"
            fill="currentColor"
            r="0.55"
          />

          <path
            d="M5.5 14.6C2.2 14.5 1.6 17 3.7 18.5c1.2.8 3 .7 4.3.2M19.2 12.1l2.4.6M19.1 13l2.1 1M9 17.4l-.8 2.1M14.3 17l1.1 2"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.45"
          />
        </>
      ) : null}

      {type === "flea" ? (
        <>
          <path
            d="M14.7 5.1c-3.1-.7-6 1.2-6.8 4.6-.8 3.5 1.1 7 4.4 8 3.1.9 6.2-1 7.1-4.4.8-3.3-1.3-7.4-4.7-8.2Z"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <path
            d="M9 10.2 4.4 8.5M8.3 13.1 3.4 14M10.3 16.6 7.1 20M14.2 17.8l1.4 3M17.3 15.8l3.4 2.1M18.1 11.8l3.4-.6M13.4 6.2 12.7 3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.45"
          />
        </>
      ) : null}

      {type === "tick" ? (
        <>
          <ellipse
            cx="12"
            cy="12.8"
            rx="4.1"
            ry="5.1"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <circle
            cx="12"
            cy="6.1"
            r="1.6"
            stroke="currentColor"
            strokeWidth="1.45"
          />

          <path
            d="M9.1 9.2 5.4 6.4M8 11.3 3.7 10M7.9 14.2l-4.3 1.4M9.1 16.7 5.8 20M14.9 9.2l3.7-2.8M16 11.3l4.3-1.3M16.1 14.2l4.3 1.4M14.9 16.7l3.3 3.3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.45"
          />
        </>
      ) : null}
    </svg>
  );
}
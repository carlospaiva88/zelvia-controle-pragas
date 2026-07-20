import type { HTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type BadgeProps = HTMLAttributes<HTMLSpanElement>;

export function Badge({
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span className={cn("badge", className)} {...props}>
      <span aria-hidden="true" className="badge__dot" />
      {children}
    </span>
  );
}
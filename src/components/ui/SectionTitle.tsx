import clsx from "clsx";
import type { ReactNode } from "react";

interface SectionTitleProps {
  children: ReactNode;
  className?: string;
  /** "light" on dark backgrounds, "dark" on the gold background. */
  tone?: "light" | "dark";
}

export function SectionTitle({
  children,
  className,
  tone = "light",
}: SectionTitleProps) {
  return (
    <h2
      className={clsx(
        "text-fs-2 leading-[1.3] tracking-[-2px]",
        tone === "light" ? "text-white" : "text-phthalo-green-1",
        className,
      )}
    >
      {children}
    </h2>
  );
}

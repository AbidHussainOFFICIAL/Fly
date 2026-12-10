import clsx from "clsx";
import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "offer" | "newsletter";

export type ButtonSize = "default" | "compact";

const base =
  "max-w-max rounded-pill text-fs-8 font-bold tracking-[1px] uppercase press";

const sizes: Record<ButtonSize, string> = {
  default: "px-[55px] py-[20px]",
  compact: "px-[36px] py-[15px]",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-satin-sheen-gold text-phthalo-green-1 hocus:bg-white hocus:text-phthalo-green-1",
  secondary:
    "bg-white text-phthalo-green-1 hocus:bg-satin-sheen-gold hocus:text-phthalo-green-1",
  offer:
    "bg-phthalo-green-2 text-white hocus:bg-white hocus:text-phthalo-green-2",
  newsletter:
    "flex items-center gap-[10px] bg-phthalo-green-2 px-[55px] py-[15px] text-white",
};

export function buttonClasses(
  variant: ButtonVariant,
  className?: string,
  size: ButtonSize = "default",
) {
  return clsx(
    base,
    variant !== "newsletter" && sizes[size],
    variants[variant],
    className,
  );
}

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function Button({
  href,
  variant = "primary",
  size = "default",
  className,
  children,
}: ButtonProps) {
  return (
    <Link href={href} className={buttonClasses(variant, className, size)}>
      {children}
    </Link>
  );
}

import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-7 text-xs font-medium uppercase tracking-[0.18em] transition-colors";

const variants = {
  solid: "bg-mocha text-white hover:bg-cocoa disabled:bg-blush disabled:text-cocoa",
  outline: "border border-mocha text-cocoa hover:bg-mocha hover:text-white",
};

type Variant = keyof typeof variants;

export const buttonClass = (variant: Variant = "solid", extra = "") => `${base} ${variants[variant]} ${extra}`;

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className)} />;
}

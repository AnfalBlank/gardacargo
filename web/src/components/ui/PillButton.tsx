"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { forwardRef, type ReactNode } from "react";

type Variant = "ink" | "outline" | "signal" | "ghost";

type SharedProps = {
  variant?: Variant;
  arrow?: boolean;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
};

const base =
  "relative inline-flex items-center justify-center gap-2 font-medium tracking-tight whitespace-nowrap rounded-[var(--radius-cta)] transition-[transform,background,color,border-color] duration-300 will-change-transform select-none";

const variants: Record<Variant, string> = {
  ink:
    "bg-[var(--color-ink)] text-[var(--color-canvas)] border border-[var(--color-ink)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_rgba(20,20,19,0.55)]",
  outline:
    "bg-white text-[var(--color-ink)] border border-[var(--color-ink)] hover:-translate-y-0.5 hover:bg-[var(--color-ink)] hover:text-[var(--color-canvas)]",
  signal:
    "bg-[var(--color-signal)] text-white border-0 hover:-translate-y-0.5 hover:bg-[var(--color-clay)]",
  ghost:
    "bg-transparent text-[var(--color-ink)] border border-transparent hover:border-[var(--color-ink)]",
};

const sizes = {
  sm: "text-[13px] h-9 px-5",
  md: "text-[15px] h-11 px-6",
  lg: "text-[16px] h-12 px-7",
} as const;

type ButtonProps = SharedProps &
  Omit<HTMLMotionProps<"button">, keyof SharedProps>;

type AnchorProps = SharedProps & {
  href: string;
  external?: boolean;
};

export const PillButton = forwardRef<HTMLButtonElement, ButtonProps>(
  function PillButton(
    { variant = "ink", arrow, size = "md", className, children, ...rest },
    ref,
  ) {
    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.97 }}
        className={cn(base, variants[variant], sizes[size], className)}
        {...rest}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
          {arrow ? (
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          ) : null}
        </span>
      </motion.button>
    );
  },
);

export function PillLink({
  variant = "ink",
  size = "md",
  arrow,
  href,
  external,
  className,
  children,
}: AnchorProps) {
  const cls = cn(base, variants[variant], sizes[size], "group", className);
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cls}
      >
        <span className="relative z-10 flex items-center gap-2">
          {children}
          {arrow ? <ArrowUpRight className="size-4" strokeWidth={2} /> : null}
        </span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {arrow ? <ArrowUpRight className="size-4" strokeWidth={2} /> : null}
      </span>
    </Link>
  );
}

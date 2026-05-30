import Image from "next/image";
import { cn } from "@/lib/cn";

type Size = "sm" | "md" | "lg";

const SIZE: Record<Size, { h: number; w: number }> = {
  sm: { h: 32, w: 41 },
  md: { h: 40, w: 52 },
  lg: { h: 56, w: 72 },
};

export function Logo({
  size = "sm",
  tone = "ink",
  withWordmark = true,
  className,
}: {
  size?: Size;
  tone?: "ink" | "cream";
  withWordmark?: boolean;
  className?: string;
}) {
  const s = SIZE[size];
  const isCream = tone === "cream";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        size === "lg" && "gap-3.5",
        className,
      )}
    >
      <Image
        src="/logo.png"
        width={s.w}
        height={s.h}
        alt="Garda Cargo"
        priority
        className={cn(
          "h-auto select-none object-contain",
          isCream && "brightness-0 invert",
        )}
        style={{ height: s.h }}
      />
      {withWordmark ? (
        <span
          className={cn(
            "font-semibold tracking-tight",
            size === "sm" && "text-[17px]",
            size === "md" && "text-[20px]",
            size === "lg" && "text-[26px]",
            isCream ? "text-[var(--color-canvas)]" : "text-[var(--color-ink)]",
          )}
        >
          Garda<span className="text-[var(--color-signal-light)]">.</span>Cargo
        </span>
      ) : null}
    </span>
  );
}

/** Plane SVG used for hero / decorative animations */
export function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        d="M58 12 L36 30 L48 36 L42 50 L34 38 L20 48 L8 46 L20 36 L4 32 L8 28 L24 30 L28 14 L34 12 L38 26 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Stylized cargo crate icon */
export function CrateIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M3 7 L12 3 L21 7 V17 L12 21 L3 17 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M3 7 L12 11 L21 7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 11 V21" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 5.5 L18 9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

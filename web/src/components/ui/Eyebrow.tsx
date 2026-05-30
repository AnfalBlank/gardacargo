import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  className,
  tone = "ink",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "ink" | "cream";
}) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "cream" && "text-[var(--color-canvas)]",
        className,
      )}
    >
      {children}
    </span>
  );
}

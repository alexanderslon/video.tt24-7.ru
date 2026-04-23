import { clsx } from "@/lib/clsx";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={clsx(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <div
          className={clsx(
            "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]",
            dark ? "text-brand-200" : "text-brand-700"
          )}
        >
          <span
            className={clsx(
              "h-1.5 w-1.5 rounded-full",
              dark ? "bg-brand-300" : "bg-brand-500"
            )}
          />
          {eyebrow}
        </div>
      )}
      <h2
        className={clsx(
          "mt-3 text-3xl sm:text-4xl md:text-[44px] leading-[1.1] font-bold tracking-tight",
          dark ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={clsx(
            "mt-4 text-base sm:text-lg leading-relaxed",
            dark ? "text-white/70" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

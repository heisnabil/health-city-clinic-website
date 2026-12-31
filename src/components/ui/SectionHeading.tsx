import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  action,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        !isCenter && action && "lg:flex-row lg:items-end lg:justify-between",
        isCenter && "items-center text-center max-w-2xl mx-auto",
        className
      )}
    >
      <div className={cn("max-w-2xl", isCenter && "flex flex-col items-center")}>
        <div className="flex items-center gap-2.5 mb-3">
          <span
            className="inline-block h-[2px] w-6 bg-burgundy-hover"
            aria-hidden="true"
          />
          <span className="text-xs font-semibold tracking-[0.14em] uppercase text-ink-muted">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-serif text-[2rem] leading-[1.12] tracking-[-0.02em] sm:text-[2.45rem] lg:text-[2.7rem] font-medium text-ink">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-[15px] sm:text-base leading-[1.65] text-ink-muted">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

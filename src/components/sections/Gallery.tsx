"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PosterViewer } from "@/components/ui/PosterViewer";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Clinic", "Dental", "Diagnostics", "Doctors"] as const;

export function Gallery() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const visibleItems =
    category === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === category);

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleItems.length - 1));

  return (
    <section
      id="gallery"
      className="bg-obsidian border-b border-border-dark py-14 lg:py-22"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="Original Clinic Archive"
            title="Clinic posters & schedules"
            description="Schedules, official rate list, dental offers, and diagnostic posters."
          />
        </Reveal>

        {/* Category Filter */}
        <div
          className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Filter gallery posters"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(0);
                }}
                className={cn(
                  "shrink-0 min-h-[40px] rounded-lg border px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors focus-ring cursor-pointer",
                  active
                    ? "bg-burgundy text-ink border-burgundy"
                    : "bg-surface text-ink-muted border-border-dark hover:border-border-strong hover:text-ink"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleItems.map((item, idx) => (
            <PosterViewer
              key={item.id}
              poster={{
                src: visibleItems[safeIndex]?.src ?? item.src,
                alt: visibleItems[safeIndex]?.alt ?? item.alt,
                title: visibleItems[safeIndex]?.title ?? item.title,
                subtitle: visibleItems[safeIndex]?.description ?? item.description,
              }}
              onPrev={
                visibleItems.length > 1
                  ? () =>
                      setActiveIndex(
                        (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                  : undefined
              }
              onNext={
                visibleItems.length > 1
                  ? () => setActiveIndex((prev) => (prev + 1) % visibleItems.length)
                  : undefined
              }
              trigger={
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group flex flex-col rounded-xl border border-border-dark bg-surface overflow-hidden text-left hover:border-burgundy-hover transition-all duration-200 hover:-translate-y-0.5 focus-ring cursor-pointer h-full"
                >
                  <div className="relative aspect-[4/5] w-full bg-elevated overflow-hidden border-b border-border-dark">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 310px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-md bg-obsidian/90 px-2 py-0.5 text-[10.5px] font-semibold text-ink border border-border-dark">
                      {item.category}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-obsidian/90 border border-border-dark text-burgundy-hover opacity-90 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col">
                    <h3 className="font-serif text-base font-medium text-ink leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </button>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

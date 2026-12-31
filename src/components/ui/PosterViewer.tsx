"use client";

import React from "react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PosterImage {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

interface PosterViewerProps {
  poster: PosterImage;
  trigger?: React.ReactNode;
  className?: string;
  onPrev?: () => void;
  onNext?: () => void;
}

export function PosterViewer({
  poster,
  trigger,
  className,
  onPrev,
  onNext,
}: PosterViewerProps) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        {trigger ?? (
          <button
            type="button"
            className={cn(
              "inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted hover:text-ink transition-colors focus-ring cursor-pointer rounded-md px-1 py-0.5",
              className
            )}
          >
            <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.9} />
            <span>View original poster</span>
          </button>
        )}
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#050304]/85 backdrop-blur-xs" />
        <Dialog.Content className="fixed inset-4 sm:inset-8 z-50 flex flex-col max-w-5xl mx-auto my-auto max-h-[92vh] rounded-xl bg-surface border border-border-dark shadow-2xl overflow-hidden outline-none">
          <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-border-dark bg-obsidian">
            <div className="min-w-0">
              <Dialog.Title className="font-serif text-lg sm:text-xl font-medium text-ink truncate">
                {poster.title}
              </Dialog.Title>
              {poster.subtitle ? (
                <Dialog.Description className="text-xs sm:text-sm text-ink-muted mt-0.5">
                  {poster.subtitle}
                </Dialog.Description>
              ) : (
                <Dialog.Description className="sr-only">
                  Full-resolution view of {poster.title}
                </Dialog.Description>
              )}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {onPrev ? (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous poster"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-dark bg-elevated text-ink hover:border-burgundy-hover transition-colors focus-ring cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              ) : null}
              {onNext ? (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next poster"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-dark bg-elevated text-ink hover:border-burgundy-hover transition-colors focus-ring cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : null}
              <Dialog.Close
                aria-label="Close viewer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-dark bg-elevated text-ink hover:border-burgundy-hover transition-colors focus-ring cursor-pointer"
              >
                <X className="h-4 w-4" />
              </Dialog.Close>
            </div>
          </div>

          <div className="relative flex-1 min-h-[320px] sm:min-h-[480px] bg-[#080608] p-3 sm:p-6 overflow-auto flex items-center justify-center">
            <div className="relative w-full h-[68vh] max-h-[760px]">
              <Image
                src={poster.src}
                alt={poster.alt}
                fill
                sizes="(max-width: 768px) 95vw, 960px"
                className="object-contain"
              />
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

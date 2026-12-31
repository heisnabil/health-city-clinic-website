"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Dialog } from "radix-ui";
import { CalendarDays, Menu, MessageCircle, X } from "lucide-react";
import { CLINIC_INFO, CLINIC_PHONES, NAV_ITEMS } from "@/data/clinic";
import { BookingDialog } from "@/components/ui/BookingDialog";
import { getDepartmentWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200 border-b",
        scrolled
          ? "bg-obsidian/95 backdrop-blur-md border-border-dark shadow-[0_4px_24px_rgba(5,3,4,0.55)]"
          : "bg-obsidian/90 backdrop-blur-sm border-border-dark/70"
      )}
    >
      <div className="editorial-container flex h-[74px] items-center justify-between gap-4">
        {/* Brand identity */}
        <a
          href="#home"
          className="flex items-center gap-3 shrink-0 focus-ring rounded-lg"
          aria-label="Health City Clinic — Home"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border-dark bg-white">
            <Image
              src={CLINIC_INFO.logoSrc}
              alt="Health City Clinic official logo"
              fill
              sizes="40px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[18px] sm:text-[19px] font-medium tracking-[-0.015em] text-ink">
              {CLINIC_INFO.name}
            </span>
            <span className="text-[11px] text-ink-muted mt-1 tracking-[0.02em]">
              {CLINIC_INFO.locationShort}
            </span>
          </div>
        </a>

        {/* Desktop navigation (1024px+) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const active = activeId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-2.5 xl:px-3 py-2 text-[13px] xl:text-[13.5px] font-medium rounded-md transition-colors focus-ring whitespace-nowrap",
                  active
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink hover:bg-surface"
                )}
              >
                {item.label}
                {active ? (
                  <span
                    className="absolute left-2.5 right-2.5 xl:left-3 xl:right-3 bottom-1 h-[2px] rounded-full bg-burgundy-hover"
                    aria-hidden="true"
                  />
                ) : null}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <BookingDialog
            defaultDepartment="general"
            trigger={
              <button
                type="button"
                className="hidden sm:inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-burgundy px-4 text-[13px] font-semibold text-ink hover:bg-burgundy-hover transition-colors focus-ring cursor-pointer whitespace-nowrap"
              >
                <CalendarDays className="h-4 w-4 text-ink/90" />
                <span>Book Appointment</span>
              </button>
            }
          />

          {/* Mobile Menu Sheet */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-border-dark bg-surface text-ink hover:border-burgundy-hover transition-colors focus-ring cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-[#050304]/80 backdrop-blur-xs" />
              <Dialog.Content className="fixed right-0 top-0 bottom-0 z-50 w-[86vw] max-w-sm bg-surface border-l border-border-dark shadow-2xl flex flex-col outline-none">
                <div className="flex items-center justify-between px-5 h-[74px] border-b border-border-dark bg-obsidian">
                  <div className="flex items-center gap-2.5">
                    <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-border-dark bg-white">
                      <Image
                        src={CLINIC_INFO.logoSrc}
                        alt="Health City Clinic logo"
                        fill
                        sizes="36px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div>
                      <Dialog.Title className="font-serif text-base font-medium text-ink leading-none">
                        {CLINIC_INFO.name}
                      </Dialog.Title>
                      <Dialog.Description className="text-[11px] text-ink-muted mt-1">
                        {CLINIC_INFO.locationShort}
                      </Dialog.Description>
                    </div>
                  </div>
                  <Dialog.Close
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-dark bg-elevated text-ink hover:border-burgundy-hover transition-colors focus-ring cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </Dialog.Close>
                </div>

                <nav
                  aria-label="Mobile navigation"
                  className="flex-1 overflow-y-auto px-4 py-5 space-y-1"
                >
                  {NAV_ITEMS.map((item) => {
                    const id = item.href.replace("#", "");
                    const active = activeId === id;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-lg px-3.5 py-3 text-[15px] font-medium transition-colors focus-ring",
                          active
                            ? "bg-elevated text-ink border border-border-dark"
                            : "text-ink-muted hover:bg-elevated/60 hover:text-ink"
                        )}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-burgundy-hover" />
                        ) : null}
                      </a>
                    );
                  })}

                  <div className="pt-5 mt-5 border-t border-border-dark space-y-2.5">
                    <p className="px-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      WhatsApp Appointment Desks
                    </p>
                    {(["general", "dental", "diagnostics"] as const).map((dept) => {
                      const info = CLINIC_PHONES[dept];
                      return (
                        <a
                          key={dept}
                          href={getDepartmentWhatsAppUrl({ department: dept })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between rounded-lg border border-border-dark bg-obsidian px-3.5 py-2.5 hover:border-burgundy-hover transition-colors focus-ring"
                        >
                          <div>
                            <div className="text-xs font-semibold text-ink">
                              {info.label}
                            </div>
                            <div className="text-[11px] text-ink-muted tabular-nums">
                              {info.display}
                            </div>
                          </div>
                          <MessageCircle className="h-4 w-4 text-burgundy-hover shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </nav>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { CLINIC_INFO, CLINIC_PHONES } from "@/data/clinic";
import {
  type AppointmentDepartment,
  getDepartmentWhatsAppUrl,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const DEPARTMENTS: Array<{
  key: AppointmentDepartment;
  label: string;
  division: string;
  phone: string;
  hint: string;
}> = [
  {
    key: "general",
    label: "General OPD",
    division: CLINIC_PHONES.general.division,
    phone: CLINIC_PHONES.general.display,
    hint: "Physicians, Gynae, ENT, Ortho, Paediatrics & Psychiatry",
  },
  {
    key: "dental",
    label: "Dental Care",
    division: CLINIC_PHONES.dental.division,
    phone: CLINIC_PHONES.dental.display,
    hint: "Dr. Supriya Jaglan · RCT, Braces, Dentures & Scaling",
  },
  {
    key: "diagnostics",
    label: "Diagnostics",
    division: CLINIC_PHONES.diagnostics.division,
    phone: CLINIC_PHONES.diagnostics.display,
    hint: "Scanhealth · Blood, Urine, X-Ray, ECG, Uroflowmetry & HSG",
  },
];

export function Hero() {
  const [selectedDept, setSelectedDept] =
    useState<AppointmentDepartment>("general");
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 26]
  );

  const active =
    DEPARTMENTS.find((d) => d.key === selectedDept) ?? DEPARTMENTS[0];

  const whatsappHref = getDepartmentWhatsAppUrl({
    department: selectedDept,
  });

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative bg-obsidian border-b border-border-dark overflow-hidden"
    >
      {/* Subtle architectural deep-maroon radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 48% at 84% 26%, rgba(90,29,50,0.16) 0%, rgba(0,0,0,0) 70%)",
        }}
      />

      <div className="editorial-container relative py-12 sm:py-16 lg:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Cinematic Editorial Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ink-muted"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EASE_EDITORIAL }}
                style={{ originX: 0 }}
                className="h-[2px] w-6 bg-burgundy-hover inline-block"
                aria-hidden="true"
              />
              <span>Health City Clinic · Badarpur, New Delhi</span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
                className="font-serif text-[2rem] sm:text-[3.1rem] lg:text-[3.85rem] font-medium leading-[1.08] tracking-[-0.025em] text-ink max-w-[18ch]"
              >
                Healthcare, dental care and diagnostics in Badarpur.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: EASE_EDITORIAL }}
                className="text-[15px] sm:text-[17px] leading-[1.65] text-ink-muted max-w-[54ch]"
              >
                Explore specialist consultations, dental treatments and diagnostic
                facilities at Health City Clinic, New Delhi.
              </motion.p>
            </div>

            {/* Unified Department WhatsApp Booking Control */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_EDITORIAL }}
              className="rounded-xl border border-border-dark bg-surface p-3.5 sm:p-5 max-w-xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.11em] text-ink-muted">
                  Appointment Department
                </span>
                <span className="text-xs font-medium text-ink tabular-nums">
                  {active.phone}
                </span>
              </div>

              <div
                className="grid grid-cols-3 gap-1 rounded-lg bg-obsidian p-1 border border-border-dark"
                role="tablist"
                aria-label="Appointment department"
              >
                {DEPARTMENTS.map((dept) => {
                  const isSelected = dept.key === selectedDept;
                  return (
                    <button
                      key={dept.key}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDept(dept.key)}
                      className={cn(
                        "relative min-h-[40px] rounded-md px-1.5 sm:px-2.5 py-2 text-[11px] sm:text-[13px] font-semibold transition-colors focus-ring cursor-pointer",
                        isSelected
                          ? "text-ink"
                          : "text-ink-muted hover:text-ink"
                      )}
                    >
                      {isSelected ? (
                        <motion.span
                          layoutId="hero-dept-indicator"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-md bg-maroon border border-burgundy/60"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="relative z-10">{dept.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 pt-3 border-t border-border-dark">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.key}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ink">
                        {active.division}
                      </div>
                      <p className="text-xs text-ink-muted truncate mt-0.5">
                        {active.hint}
                      </p>
                    </div>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-burgundy hover:bg-burgundy-hover px-4 text-xs font-semibold text-ink transition-all duration-200 focus-ring whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Book {active.label}</span>
                    </a>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Location & Hours Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: EASE_EDITORIAL }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-ink-muted pt-1"
            >
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-burgundy-hover shrink-0" />
                <span className="tabular-nums">
                  Open Daily: {CLINIC_INFO.workingHours}
                </span>
              </div>
              <a
                href="#contact"
                className="flex items-center gap-1.5 hover:text-ink transition-colors focus-ring rounded"
              >
                <MapPin className="h-3.5 w-3.5 text-burgundy-hover shrink-0" />
                <span>{CLINIC_INFO.addressDisplay}</span>
              </a>
              <a
                href="#doctors"
                className="group inline-flex items-center gap-1 font-semibold text-ink hover:text-burgundy-hover transition-colors focus-ring rounded"
              >
                <span>Doctor Timings</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Authentic Brand Anchor with Controlled Parallax (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_EDITORIAL }}
            style={{ y: parallaxY }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-xl border border-border-dark bg-surface p-7 sm:p-10 flex flex-col items-center text-center shadow-[0_18px_48px_rgba(5,3,4,0.5)]">
              <div
                className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-maroon via-burgundy to-burgundy-hover rounded-t-xl"
                aria-hidden="true"
              />
              <div className="rounded-xl bg-white p-4 sm:p-5 border border-border-dark/40">
                <div className="relative h-40 w-40 sm:h-48 sm:w-48">
                  <Image
                    src={CLINIC_INFO.logoSrc}
                    alt="Health City Clinic official logo — हेल्थ सिटी क्लिनिक"
                    fill
                    sizes="(max-width: 640px) 160px, 192px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="mt-6 w-full pt-5 border-t border-border-dark grid grid-cols-3 divide-x divide-border-dark text-center">
                <div className="px-2">
                  <div className="font-serif text-xl sm:text-2xl font-medium text-ink">
                    8
                  </div>
                  <div className="text-[11px] text-ink-muted mt-0.5">
                    Doctors
                  </div>
                </div>
                <div className="px-2">
                  <div className="font-serif text-xl sm:text-2xl font-medium text-ink">
                    5
                  </div>
                  <div className="text-[11px] text-ink-muted mt-0.5">
                    Dental Offers
                  </div>
                </div>
                <div className="px-2">
                  <div className="font-serif text-xl sm:text-2xl font-medium text-ink">
                    10
                  </div>
                  <div className="text-[11px] text-ink-muted mt-0.5">
                    Diagnostic Tests
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

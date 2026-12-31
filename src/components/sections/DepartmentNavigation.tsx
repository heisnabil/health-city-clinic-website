"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { CLINIC_PHONES } from "@/data/clinic";
import { StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export function DepartmentNavigation() {
  return (
    <section
      id="departments"
      className="bg-surface border-b border-border-dark py-12 lg:py-16"
    >
      <div className="editorial-container">
        {/* Asymmetric Bento Grid */}
        <StaggerGroup
          staggerDelay={0.07}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        >
          {/* Bento Primary Tile — Main Clinic (6 cols) */}
          <StaggerItem className="lg:col-span-6">
            <a
              href="#doctors"
              className="group relative flex h-full flex-col justify-between rounded-xl border border-border-dark bg-elevated p-6 sm:p-8 transition-all duration-250 hover:-translate-y-0.5 hover:border-burgundy-hover focus-ring overflow-hidden"
            >
              <div
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-burgundy"
                aria-hidden="true"
              />
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  <span>Division 01 · Main Clinic</span>
                  <span className="tabular-nums text-burgundy-hover">OPD</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-[1.85rem] font-medium text-ink leading-snug mt-3">
                  Health City Clinic — General OPD
                </h2>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed max-w-md">
                  Daily physicians and visiting specialists across OBS &amp; GYNAE,
                  ENT, Orthopaedics, Paediatrics, and Psychiatry, plus emergency &amp;
                  home-care procedures.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border-dark flex items-center justify-between text-xs">
                <span className="text-ink-muted tabular-nums">
                  {CLINIC_PHONES.general.display}
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink group-hover:text-burgundy-hover transition-colors">
                  <span>Doctor Timetable</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </StaggerItem>

          {/* Bento Secondary Column (6 cols, 2-col on tablet, stacked on desktop) */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
            <StaggerItem>
              <a
                href="#dental"
                className="group relative flex flex-col justify-between rounded-xl border border-border-dark bg-obsidian p-6 transition-all duration-250 hover:-translate-y-0.5 hover:border-burgundy-hover focus-ring overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-maroon"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Division 02 · Dental Care
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink mt-1">
                      Health City Dental Clinic
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                      Dr. Supriya Jaglan (BDS, Implantologist, MIDA) — RCT, dentures,
                      metal braces, scaling &amp; kids care.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-burgundy-hover shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
                <div className="mt-4 pt-3 border-t border-border-dark/80 text-xs text-ink-muted tabular-nums">
                  {CLINIC_PHONES.dental.display}
                </div>
              </a>
            </StaggerItem>

            <StaggerItem>
              <a
                href="#diagnostics"
                className="group relative flex flex-col justify-between rounded-xl border border-border-dark bg-obsidian p-6 transition-all duration-250 hover:-translate-y-0.5 hover:border-burgundy-hover focus-ring overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-burgundy"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Division 03 · Diagnostics
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-ink mt-1">
                      Scanhealth Diagnostics
                    </h2>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                      Blood &amp; Urine tests, X-Ray, ECG, IVP, HSG, Uroflowmetry,
                      CTG, and ENT endoscopy.
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-burgundy-hover shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
                <div className="mt-4 pt-3 border-t border-border-dark/80 text-xs text-ink-muted tabular-nums">
                  {CLINIC_PHONES.diagnostics.display}
                </div>
              </a>
            </StaggerItem>
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}

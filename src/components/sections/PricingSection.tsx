"use client";

import React from "react";
import { Accordion } from "radix-ui";
import { ChevronDown } from "lucide-react";
import {
  CONSULTATION_FEES,
  PROCEDURES_AND_NURSING,
  SPECIALISED_PROCEDURES_AND_DIAGNOSTICS,
} from "@/data/rates";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function PricingSection() {
  return (
    <section
      id="rates"
      className="bg-surface border-b border-border-dark py-14 lg:py-22"
    >
      <div className="editorial-container space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Official Clinic Rate List"
            title="Rates & charges"
            description="Consumables and night charges apply where indicated."
          />
        </Reveal>

        {/* SECTION 09 — Procedures & Nursing Care (Desktop Table + Mobile Accordion) */}
        <Reveal>
          <div>
            <h3 className="font-serif text-2xl font-medium text-ink mb-4">
              Procedures &amp; Nursing Care
            </h3>

            {/* Desktop Table */}
            <div className="hidden md:block rounded-xl border border-border-dark overflow-hidden bg-obsidian">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-elevated border-b border-border-dark text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    <th className="px-5 py-3.5">Service / Particulars</th>
                    <th className="px-5 py-3.5 text-right">At Clinic</th>
                    <th className="px-5 py-3.5 text-right">At Home</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-dark text-sm">
                  {PROCEDURES_AND_NURSING.map((row) => (
                    <tr key={row.service} className="hover:bg-surface/80 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-ink">{row.service}</div>
                        {row.note ? (
                          <div className="text-[11.5px] text-ink-muted mt-0.5">{row.note}</div>
                        ) : null}
                      </td>
                      <td className="px-5 py-3.5 text-right font-medium text-ink-muted tabular-nums">
                        {row.clinic}
                      </td>
                      <td className="px-5 py-3.5 text-right font-medium text-ink tabular-nums">
                        {row.home}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Accessible Accordion */}
            <Accordion.Root
              type="single"
              collapsible
              className="md:hidden rounded-xl border border-border-dark bg-obsidian divide-y divide-border-dark overflow-hidden"
            >
              {PROCEDURES_AND_NURSING.map((row) => (
                <Accordion.Item key={row.service} value={row.service}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-surface transition-colors focus-ring cursor-pointer">
                      <span className="text-sm font-medium text-ink leading-snug">
                        {row.service}
                      </span>
                      <ChevronDown className="h-4 w-4 text-ink-muted shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="px-4 pb-3.5 pt-2 bg-surface border-t border-border-dark space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">At Clinic</span>
                      <span className="font-semibold text-ink tabular-nums">
                        {row.clinic}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">At Home</span>
                      <span className="font-semibold text-burgundy-hover tabular-nums">
                        {row.home}
                      </span>
                    </div>
                    {row.note ? (
                      <p className="text-[11px] text-ink-muted pt-1 border-t border-border-dark">
                        {row.note}
                      </p>
                    ) : null}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </Reveal>

        {/* SECTION 10 & 11 — Sticky Services Stack Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Specialised Procedures & Diagnostics Pricing */}
          <div className="lg:col-span-7">
            <h3 className="font-serif text-2xl font-medium text-ink mb-4">
              Specialised Procedures &amp; Diagnostics
            </h3>

            <div className="rounded-xl border border-border-dark overflow-hidden divide-y divide-border-dark bg-obsidian">
              {SPECIALISED_PROCEDURES_AND_DIAGNOSTICS.map((item) => (
                <div
                  key={item.service}
                  className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-4 px-4 sm:px-5 py-3.5 hover:bg-surface/80 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-ink">{item.service}</div>
                    {item.note ? (
                      <div className="text-[11.5px] text-ink-muted mt-0.5 leading-relaxed">
                        {item.note}
                      </div>
                    ) : null}
                  </div>
                  <div className="text-sm font-semibold text-burgundy-hover tabular-nums sm:text-right shrink-0">
                    {item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sticky Consultation Fees Stack */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="mb-4">
              <h3 className="font-serif text-2xl font-medium text-ink">
                Consultation Fees
              </h3>
              <p className="text-xs text-ink-muted mt-1">
                Valid only 4 days · During OPD hours.
              </p>
            </div>

            <div className="rounded-xl border border-border-dark overflow-hidden divide-y divide-border-dark bg-obsidian">
              {CONSULTATION_FEES.map((item) => (
                <div
                  key={item.speciality}
                  className="flex items-start justify-between gap-4 px-5 py-3.5 hover:bg-surface/70 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-ink">{item.speciality}</div>
                    {item.note ? (
                      <div className="text-[11.5px] text-ink-muted mt-0.5 leading-relaxed">
                        {item.note}
                      </div>
                    ) : null}
                  </div>
                  <div className="font-serif text-xl font-medium text-ink tabular-nums shrink-0">
                    {item.fee}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { EMERGENCY_AND_HOME_SERVICES } from "@/data/rates";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export function MedicalServices() {
  return (
    <section
      id="services"
      className="bg-obsidian border-b border-border-dark py-14 lg:py-20"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="Emergency & Home Visits"
            title="General medical services"
            description="Emergency care, home visits, short stay, CTG/NST, and ECG."
            action={
              <WhatsAppButton
                department="general"
                subject="Emergency / Home Visit Enquiry"
                label="Enquire via WhatsApp"
                variant="outline"
                size="md"
              />
            }
          />
        </Reveal>

        <StaggerGroup
          staggerDelay={0.05}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {EMERGENCY_AND_HOME_SERVICES.map((service) => (
            <StaggerItem key={service.name}>
              <div className="group h-full rounded-xl border border-border-dark bg-surface p-5 flex items-start justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-burgundy-hover hover:bg-elevated">
                <div className="min-w-0">
                  <h3 className="font-serif text-[1.18rem] font-medium text-ink leading-snug">
                    {service.name}
                  </h3>
                  {service.note ? (
                    <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                      {service.note}
                    </p>
                  ) : null}
                </div>
                <span className="font-serif text-xl font-medium text-ink tabular-nums shrink-0">
                  {service.price}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

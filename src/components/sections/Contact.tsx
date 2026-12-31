"use client";

import React from "react";
import {
  AlertCircle,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { CLINIC_INFO, CLINIC_PHONES } from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { getWhatsAppLink } from "@/lib/whatsapp";

export function Contact() {
  const locationWhatsAppHref = getWhatsAppLink(
    CLINIC_PHONES.general.raw,
    "Hello Health City Clinic,\n\nCould you please share the exact street landmark and directions to Dharamvir Market, Badarpur?"
  );

  return (
    <section
      id="contact"
      className="bg-surface border-b border-border-dark py-14 lg:py-22"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="Location & Directions"
            title="Visit Health City Clinic"
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Address, Hours & Actions (5 cols) */}
          <Reveal className="lg:col-span-5">
            <div className="h-full rounded-xl border border-border-dark bg-obsidian p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-elevated text-burgundy-hover border border-border-dark">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Clinic Address
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-ink mt-1">
                      {CLINIC_INFO.addressDisplay}
                    </h3>
                  </div>
                </div>

                <div className="pt-5 border-t border-border-dark flex items-start gap-3.5">
                  <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-elevated text-burgundy-hover border border-border-dark">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      Clinic Working Hours
                    </div>
                    <div className="font-serif text-2xl font-medium text-ink tabular-nums mt-0.5">
                      {CLINIC_INFO.workingHours}
                    </div>
                    <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                      {CLINIC_INFO.workingHoursNote}
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-border-dark bg-elevated/65 p-3.5 flex items-start gap-2.5 text-[11.5px] text-ink-muted leading-relaxed">
                  <AlertCircle className="h-4 w-4 text-burgundy-hover shrink-0 mt-0.5" />
                  <p>{CLINIC_INFO.addressAuditNote}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2">
                <a
                  href={CLINIC_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-burgundy hover:bg-burgundy-hover px-4 py-2.5 text-xs font-semibold text-ink text-center transition-colors focus-ring"
                >
                  <Navigation className="h-4 w-4 shrink-0" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={locationWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-strong bg-elevated hover:border-burgundy-hover px-4 py-2.5 text-xs font-semibold text-ink text-center transition-colors focus-ring"
                >
                  <MessageCircle className="h-4 w-4 text-burgundy-hover shrink-0" />
                  <span>Confirm Exact Location on WhatsApp</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Dark Vector Google Maps Area Search Preview (7 cols) */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <a
              href={CLINIC_INFO.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Dharamvir Market, Badarpur, New Delhi search in Google Maps"
              className="group relative flex h-full min-h-[300px] sm:min-h-[360px] w-full flex-col items-center justify-center rounded-xl border border-border-dark bg-obsidian overflow-hidden focus-ring transition-colors hover:border-burgundy-hover"
            >
              <svg
                className="absolute inset-0 h-full w-full text-border-dark/65"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="maroon-map-grid"
                    width="52"
                    height="52"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 52 0 L 0 0 0 52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#maroon-map-grid)" />
                <path
                  d="M -20 170 Q 210 130, 440 185 T 900 140"
                  fill="none"
                  stroke="#110B0E"
                  strokeWidth="14"
                />
                <path
                  d="M 220 -10 Q 260 160, 210 420"
                  fill="none"
                  stroke="#110B0E"
                  strokeWidth="10"
                />
                <path
                  d="M 520 -10 Q 490 150, 560 420"
                  fill="none"
                  stroke="#271A20"
                  strokeWidth="6"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-center text-center p-6">
                <div className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-burgundy text-ink shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="mt-4 rounded-xl border border-border-dark bg-surface/95 px-5 py-3 backdrop-blur-xs">
                  <div className="text-sm font-semibold text-ink">
                    Dharamvir Market, Badarpur, New Delhi
                  </div>
                  <div className="text-xs text-burgundy-hover flex items-center justify-center gap-1.5 mt-1">
                    <span>Open area search in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

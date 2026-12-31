"use client";

import React from "react";
import Image from "next/image";
import { MessageCircle, ZoomIn } from "lucide-react";
import { DIAGNOSTIC_POSTERS, DIAGNOSTIC_SERVICES } from "@/data/diagnostics";
import { CLINIC_INFO, CLINIC_PHONES } from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DepartmentIcon } from "@/components/ui/DepartmentIcon";
import { PosterViewer } from "@/components/ui/PosterViewer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { getDepartmentWhatsAppUrl } from "@/lib/whatsapp";

const DIAGNOSTIC_GROUPS = [
  {
    title: "Pathology & Sample Collection",
    ids: ["blood-test", "urine-test"],
  },
  {
    title: "Imaging, Cardiac & Maternity Monitoring",
    ids: ["x-ray", "ecg", "ivp", "hsg", "ctg"],
  },
  {
    title: "Urology & ENT Endoscopy",
    ids: ["uroflowmetry", "throat-endoscopy", "nasal-endoscopy"],
  },
] as const;

export function Diagnostics() {
  return (
    <section
      id="diagnostics"
      className="bg-surface border-b border-border-dark py-14 lg:py-22"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="Diagnostic Division"
            title={CLINIC_INFO.diagnosticsDivision}
            description="Ten confirmed diagnostic facilities."
            action={
              <WhatsAppButton
                department="diagnostics"
                label={`Diagnostics · ${CLINIC_PHONES.diagnostics.display}`}
                variant="primary"
                size="md"
              />
            }
          />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Categorised Diagnostic Directory */}
          <div className="lg:col-span-7 space-y-4">
            {DIAGNOSTIC_GROUPS.map((group, idx) => {
              const items = group.ids
                .map((id) => DIAGNOSTIC_SERVICES.find((s) => s.id === id))
                .filter((s): s is NonNullable<typeof s> => Boolean(s));

              return (
                <Reveal key={group.title} delay={idx * 0.08}>
                  <div className="rounded-xl border border-border-dark overflow-hidden bg-obsidian transition-colors duration-250 hover:border-border-strong">
                    <div className="px-5 py-2.5 bg-elevated border-b border-border-dark text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      {group.title}
                    </div>
                    <div className="divide-y divide-border-dark">
                      {items.map((test) => (
                        <div
                          key={test.id}
                          className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-surface/80 transition-colors"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <DepartmentIcon
                              iconKey={test.iconKey}
                              className="h-4 w-4 text-burgundy-hover shrink-0 mt-1"
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-serif text-[1.08rem] font-medium text-ink leading-snug">
                                  {test.name}
                                </h3>
                                {test.listedPrice ? (
                                  <span className="rounded-md bg-maroon/70 border border-burgundy/50 px-2 py-0.5 text-[11px] font-semibold text-ink tabular-nums">
                                    {test.listedPrice}
                                  </span>
                                ) : null}
                              </div>
                              {test.shortDesc ? (
                                <p className="mt-0.5 text-xs text-ink-muted leading-relaxed">
                                  {test.shortDesc}
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <a
                            href={getDepartmentWhatsAppUrl({
                              department: "diagnostics",
                              subject: test.listedPrice
                                ? `${test.name} (${test.listedPrice})`
                                : test.name,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Enquire about ${test.name} on WhatsApp`}
                            className="shrink-0 inline-flex h-9 min-w-[40px] items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-elevated px-3 text-xs font-semibold text-ink hover:bg-burgundy hover:border-burgundy transition-colors focus-ring"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Book</span>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Sticky Editorial Diagnostic Artwork Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="rounded-xl border border-border-dark bg-elevated/65 p-5">
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-ink mb-3">
                Diagnostic Information Posters
              </div>

              <PosterViewer
                poster={DIAGNOSTIC_POSTERS[0]}
                trigger={
                  <button
                    type="button"
                    className="group relative w-full aspect-[4/3] rounded-lg overflow-hidden border border-border-dark bg-obsidian focus-ring cursor-pointer"
                  >
                    <Image
                      src={DIAGNOSTIC_POSTERS[0].src}
                      alt={DIAGNOSTIC_POSTERS[0].alt}
                      fill
                      sizes="(max-width: 1024px) 92vw, 460px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-obsidian/90 border border-border-dark px-2.5 py-1 text-[11px] font-semibold text-ink">
                      <ZoomIn className="h-3 w-3 text-burgundy-hover" />
                      <span>Open</span>
                    </span>
                  </button>
                }
              />
              <div className="mt-2.5">
                <div className="text-sm font-semibold text-ink">
                  {DIAGNOSTIC_POSTERS[0].title}
                </div>
                <p className="text-xs text-ink-muted">{DIAGNOSTIC_POSTERS[0].subtitle}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-border-dark grid grid-cols-2 gap-3">
                {DIAGNOSTIC_POSTERS.slice(1).map((poster) => (
                  <PosterViewer
                    key={poster.id}
                    poster={poster}
                    trigger={
                      <button
                        type="button"
                        className="group text-left focus-ring rounded-lg cursor-pointer"
                      >
                        <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden border border-border-dark bg-obsidian">
                          <Image
                            src={poster.src}
                            alt={poster.alt}
                            fill
                            sizes="(max-width: 1024px) 44vw, 220px"
                            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="mt-1.5 text-xs font-semibold text-ink leading-snug group-hover:text-burgundy-hover transition-colors">
                          {poster.title}
                        </div>
                      </button>
                    }
                  />
                ))}
              </div>
            </div>

            <p className="text-[11.5px] text-ink-muted leading-relaxed px-1">
              Unlisted test fees (Blood Test, Urine Test, HSG) are available on WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

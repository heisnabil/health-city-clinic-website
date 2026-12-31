"use client";

import React from "react";
import Image from "next/image";
import { Check, MessageCircle, ZoomIn } from "lucide-react";
import { DENTAL_OFFERS, OTHER_DENTAL_SERVICES } from "@/data/dental";
import { CLINIC_INFO, CLINIC_PHONES } from "@/data/clinic";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PosterViewer } from "@/components/ui/PosterViewer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";
import { getDepartmentWhatsAppUrl } from "@/lib/whatsapp";

export function DentalCare() {
  const featured = DENTAL_OFFERS[0];
  const others = DENTAL_OFFERS.slice(1);

  return (
    <section
      id="dental"
      className="bg-obsidian border-b border-border-dark py-14 lg:py-22"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow={CLINIC_INFO.dentalDivision}
            title="Dental treatments & advertised offers"
            description="Dr. Supriya Jaglan (BDS, Implantologist, MIDA)"
            action={
              <WhatsAppButton
                department="dental"
                label={`Dental · ${CLINIC_PHONES.dental.display}`}
                variant="primary"
                size="md"
              />
            }
          />
        </Reveal>

        {/* Editorial Column Showcase — Featured Root Canal Treatment */}
        <Reveal>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 rounded-xl border border-border-dark bg-surface overflow-hidden transition-colors duration-300 hover:border-border-strong">
            <div className="md:col-span-5 bg-elevated/65 p-5 sm:p-7 flex items-center justify-center border-b md:border-b-0 md:border-r border-border-dark">
              <PosterViewer
                poster={{
                  src: featured.posterSrc,
                  alt: featured.posterAlt,
                  title: featured.title,
                  subtitle: "Health City Dental Clinic promotional poster",
                }}
                trigger={
                  <button
                    type="button"
                    aria-label={`Open full-size poster for ${featured.title}`}
                    className="group relative w-full max-w-[320px] aspect-[3/4] rounded-lg overflow-hidden border border-border-dark bg-obsidian focus-ring cursor-pointer"
                  >
                    <Image
                      src={featured.posterSrc}
                      alt={featured.posterAlt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 320px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-obsidian/90 border border-border-dark px-2.5 py-1 text-[11px] font-semibold text-ink">
                      <ZoomIn className="h-3.5 w-3.5 text-burgundy-hover" />
                      <span>Zoom</span>
                    </span>
                  </button>
                }
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-[0.11em] text-burgundy-hover">
                    Root Canal Offer
                  </span>
                  <span className="text-ink-muted">
                    Dr. Supriya Jaglan · BDS, Implantologist, MIDA
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl sm:text-[2.1rem] font-medium text-ink leading-tight">
                  {featured.title}
                </h3>

                <div className="mt-2.5 flex items-baseline gap-2.5">
                  <span className="font-serif text-3xl sm:text-4xl font-semibold text-ink tabular-nums">
                    {featured.priceLabel}
                  </span>
                  <span className="text-xs text-ink-muted">
                    Promotional advertisement
                  </span>
                </div>

                <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-xl">
                  {featured.summary}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {featured.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-ink/90">
                      <Check className="h-4 w-4 text-burgundy-hover shrink-0 mt-0.5" strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-border-dark flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                {featured.promoNote ? (
                  <p className="text-xs text-ink-muted max-w-md">{featured.promoNote}</p>
                ) : null}
                <a
                  href={getDepartmentWhatsAppUrl({
                    department: "dental",
                    subject: `${featured.title} (${featured.priceLabel})`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-burgundy hover:bg-burgundy-hover px-4.5 text-xs font-semibold text-ink transition-colors focus-ring"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Book RCT Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Hover-Reveal Editorial Cards for Remaining 4 Dental Offers */}
        <StaggerGroup staggerDelay={0.07} className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {others.map((offer) => (
            <StaggerItem key={offer.id}>
              <article className="group flex h-full flex-col sm:flex-row md:flex-col xl:flex-row rounded-xl border border-border-dark bg-surface overflow-hidden transition-all duration-250 hover:-translate-y-0.5 hover:border-burgundy-hover">
                <PosterViewer
                  poster={{
                    src: offer.posterSrc,
                    alt: offer.posterAlt,
                    title: offer.title,
                    subtitle: `${offer.pricePrefix ? `${offer.pricePrefix} ` : ""}${offer.priceLabel}`,
                  }}
                  trigger={
                    <button
                      type="button"
                      aria-label={`View original poster for ${offer.title}`}
                      className="relative w-full sm:w-40 md:w-full xl:w-44 aspect-[4/3] sm:aspect-auto md:aspect-[4/3] xl:aspect-auto shrink-0 bg-elevated overflow-hidden border-b sm:border-b-0 sm:border-r md:border-r-0 md:border-b xl:border-b-0 xl:border-r border-border-dark focus-ring cursor-pointer"
                    >
                      <Image
                        src={offer.posterSrc}
                        alt={offer.posterAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-md bg-obsidian/85 border border-border-dark text-ink opacity-85 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="h-3.5 w-3.5 text-burgundy-hover" />
                      </span>
                    </button>
                  }
                />

                <div className="flex-1 p-5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-[1.22rem] font-medium text-ink leading-snug">
                        {offer.title}
                      </h3>
                      <span className="font-serif text-xl font-semibold text-ink tabular-nums shrink-0">
                        {offer.pricePrefix ? `${offer.pricePrefix} ` : ""}
                        {offer.priceLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {offer.summary}
                    </p>
                    <ul className="mt-2.5 space-y-1">
                      {offer.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-1.5 text-xs text-ink/90">
                          <Check className="h-3.5 w-3.5 text-burgundy-hover shrink-0" strokeWidth={2.2} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-border-dark/80">
                    <a
                      href={getDepartmentWhatsAppUrl({
                        department: "dental",
                        subject: `${offer.title} (${offer.priceLabel})`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-burgundy-hover hover:text-ink transition-colors focus-ring rounded"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Other Advertised Dental Services */}
        <div className="mt-5 rounded-xl border border-border-dark bg-surface px-5 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-ink mr-1">
              Additional Dental Services:
            </span>
            {OTHER_DENTAL_SERVICES.map((service) => (
              <a
                key={service}
                href={getDepartmentWhatsAppUrl({
                  department: "dental",
                  subject: service,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md border border-border-dark bg-elevated px-2.5 py-1 text-xs font-medium text-ink-muted hover:border-burgundy-hover hover:text-ink transition-colors focus-ring"
              >
                {service}
              </a>
            ))}
          </div>
          <span className="text-[11px] text-ink-muted shrink-0">
            Free X-ray / consultation offers are promotional ads — confirm validity at the dental desk.
          </span>
        </div>
      </div>
    </section>
  );
}

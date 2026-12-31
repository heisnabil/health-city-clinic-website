import React from "react";
import Image from "next/image";
import { Clock, MapPin } from "lucide-react";
import { CLINIC_INFO, NAV_ITEMS } from "@/data/clinic";

export function Footer() {
  return (
    <footer className="bg-obsidian text-ink border-t border-border-dark pb-20 md:pb-0">
      <div className="editorial-container py-12 lg:py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          {/* Essential Clinic Identity */}
          <div className="space-y-4 max-w-md">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white p-0.5 border border-border-dark">
                <Image
                  src={CLINIC_INFO.logoSrc}
                  alt="Health City Clinic logo"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <div>
                <div className="font-serif text-lg font-medium text-ink leading-tight">
                  {CLINIC_INFO.name}
                </div>
                <div className="text-xs text-ink-muted">{CLINIC_INFO.nameHindi}</div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              General OPD, {CLINIC_INFO.dentalDivision}, and{" "}
              {CLINIC_INFO.diagnosticsDivision} in {CLINIC_INFO.locationShort}.
            </p>
            <div className="space-y-1.5 text-xs text-ink-muted">
              <div className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-burgundy-hover shrink-0" />
                <span className="tabular-nums">
                  Clinic Hours: {CLINIC_INFO.workingHours} (Daily)
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-burgundy-hover shrink-0 mt-0.5" />
                <span>{CLINIC_INFO.addressDisplay}</span>
              </div>
            </div>
          </div>

          {/* Clean Site Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-burgundy-hover mb-3.5">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-y-2.5 gap-x-8 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-ink-muted hover:text-ink transition-colors focus-ring rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}, Badarpur, New Delhi.</p>
          <p>
            Appointments are confirmed by reception via WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}

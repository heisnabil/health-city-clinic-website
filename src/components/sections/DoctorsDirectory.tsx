"use client";

import React, { useMemo, useState } from "react";
import { Accordion } from "radix-ui";
import {
  AlertCircle,
  CalendarDays,
  ChevronDown,
  Clock,
  MessageCircle,
} from "lucide-react";
import { DOCTORS, type DoctorEntry } from "@/data/doctors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { getDepartmentWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type FilterKey = "all" | "daily" | "specialist" | "dental";

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All Doctors (8)" },
  { key: "daily", label: "Daily OPD" },
  { key: "specialist", label: "Visiting Specialists" },
  { key: "dental", label: "Dental Clinic" },
];

export function DoctorsDirectory() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const filteredDoctors = useMemo(() => {
    if (filter === "daily") {
      return DOCTORS.filter(
        (d) =>
          d.days === "All Days" ||
          d.days === "Monday to Friday" ||
          d.days === "Monday to Saturday"
      );
    }
    if (filter === "specialist") {
      return DOCTORS.filter((d) =>
        [
          "dr-gautam-kumar-arora",
          "dr-dhruv-suri",
          "dr-karim",
          "dr-shradha",
        ].includes(d.id)
      );
    }
    if (filter === "dental") {
      return DOCTORS.filter((d) => d.whatsappDepartment === "dental");
    }
    return DOCTORS;
  }, [filter]);

  return (
    <section
      id="doctors"
      className="bg-surface border-b border-border-dark py-14 lg:py-22"
    >
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="Doctors Duty Schedule"
            title="Clinic & visiting doctors"
          />
        </Reveal>

        {/* Filter Tabs */}
        <div
          className="mt-7 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="Filter doctors by schedule"
        >
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "shrink-0 min-h-[40px] rounded-lg border px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors focus-ring cursor-pointer",
                  active
                    ? "bg-burgundy text-ink border-burgundy"
                    : "bg-obsidian text-ink-muted border-border-dark hover:border-border-strong hover:text-ink"
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Desktop Typography-Led Editorial Directory (1024px+) */}
        <Reveal delay={0.05}>
          <div className="mt-5 hidden lg:block rounded-xl border border-border-dark overflow-hidden bg-obsidian">
            <div className="grid grid-cols-12 gap-4 px-6 py-3.5 bg-elevated border-b border-border-dark text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              <div className="col-span-4">Doctor &amp; Speciality</div>
              <div className="col-span-2">OPD Days</div>
              <div className="col-span-3">Timings</div>
              <div className="col-span-1 text-right">Fee</div>
              <div className="col-span-2 text-right">Appointment</div>
            </div>

            <div className="divide-y divide-border-dark">
              {filteredDoctors.map((doc) => (
                <DoctorDesktopRow key={doc.id} doctor={doc} />
              ))}
            </div>
          </div>
        </Reveal>

        {/* Tablet 2-Column Editorial Card Grid (768px–1023px) */}
        <div className="mt-5 hidden md:grid lg:hidden grid-cols-2 gap-4">
          {filteredDoctors.map((doc) => (
            <DoctorTabletCard key={doc.id} doctor={doc} />
          ))}
        </div>

        {/* Mobile Expandable Accordion (<768px) */}
        <Accordion.Root
          type="single"
          collapsible
          className="mt-5 md:hidden rounded-xl border border-border-dark bg-obsidian divide-y divide-border-dark overflow-hidden"
        >
          {filteredDoctors.map((doc) => (
            <DoctorMobileItem key={doc.id} doctor={doc} />
          ))}
        </Accordion.Root>

        {/* Provisional Schedule Disclosure */}
        <div className="mt-5 rounded-xl border border-border-dark bg-elevated/60 p-4 flex items-start gap-3">
          <AlertCircle className="h-4 w-4 text-burgundy-hover shrink-0 mt-0.5" />
          <p className="text-xs text-ink-muted leading-relaxed">
            <strong className="text-ink font-semibold">Dr. Supriya Jaglan schedule note:</strong>{" "}
            The timetable lists <em>Monday to Sunday (Saturday Off)</em>, evening{" "}
            <em>6:00 PM – 9:00 PM</em>, and fee <em>₹100</em>; dental posters list evening hours
            until <em>9:30 PM</em> and the official rate list shows <em>₹200 (50% discount)</em>.
            Confirm current hours on WhatsApp.
          </p>
        </div>
      </div>
    </section>
  );
}

function DoctorDesktopRow({ doctor }: { doctor: DoctorEntry }) {
  const waUrl = getDepartmentWhatsAppUrl({
    department: doctor.whatsappDepartment,
    subject: `${doctor.name} (${doctor.speciality})`,
  });

  return (
    <div className="grid grid-cols-12 gap-4 px-6 py-4.5 items-center hover:bg-surface/85 transition-colors">
      <div className="col-span-4 min-w-0 flex items-baseline gap-3">
        <span className="text-xs font-medium tabular-nums text-ink-muted/70 w-5 shrink-0">
          {String(doctor.serial).padStart(2, "0")}
        </span>
        <div className="min-w-0">
          <h3 className="font-serif text-[1.18rem] font-medium text-ink leading-snug truncate">
            {doctor.name}
          </h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs mt-0.5">
            <span className="font-medium text-burgundy-hover">{doctor.speciality}</span>
            {doctor.qualification ? (
              <>
                <span className="text-border-strong">·</span>
                <span className="text-ink-muted">{doctor.qualification}</span>
              </>
            ) : null}
          </div>
        </div>
      </div>

      <div className="col-span-2 text-xs sm:text-[13px] text-ink/90 leading-snug">
        {doctor.days}
      </div>

      <div className="col-span-3 space-y-1">
        {doctor.timings.map((t) => (
          <div key={t.label} className="text-xs flex items-center gap-2">
            <span className="font-semibold text-ink w-16 shrink-0">
              {t.label}
            </span>
            <span className="tabular-nums text-ink-muted">{t.time}</span>
          </div>
        ))}
      </div>

      <div className="col-span-1 text-right">
        <span className="font-serif text-xl font-medium text-ink tabular-nums">
          {doctor.fee}
        </span>
      </div>

      <div className="col-span-2 flex justify-end">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-burgundy hover:bg-burgundy-hover px-3.5 text-xs font-semibold text-ink transition-colors focus-ring whitespace-nowrap"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Book</span>
        </a>
      </div>
    </div>
  );
}

function DoctorTabletCard({ doctor }: { doctor: DoctorEntry }) {
  const waUrl = getDepartmentWhatsAppUrl({
    department: doctor.whatsappDepartment,
    subject: `${doctor.name} (${doctor.speciality})`,
  });

  return (
    <div className="rounded-xl border border-border-dark bg-obsidian p-5 flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-xl font-medium text-ink leading-snug">
              {doctor.name}
            </h3>
            <div className="text-xs mt-0.5">
              <span className="font-medium text-burgundy-hover">{doctor.speciality}</span>
              {doctor.qualification ? (
                <span className="text-ink-muted"> · {doctor.qualification}</span>
              ) : null}
            </div>
          </div>
          <span className="font-serif text-xl font-medium text-ink tabular-nums shrink-0">
            {doctor.fee}
          </span>
        </div>

        <div className="mt-4 pt-3 border-t border-border-dark space-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-ink/90">
            <CalendarDays className="h-3.5 w-3.5 text-burgundy-hover shrink-0" />
            <span>{doctor.days}</span>
          </div>
          {doctor.timings.map((t) => (
            <div key={t.label} className="flex items-center gap-2 text-ink-muted">
              <Clock className="h-3.5 w-3.5 text-burgundy-hover shrink-0" />
              <span>
                <strong className="text-ink">{t.label}:</strong>{" "}
                <span className="tabular-nums">{t.time}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-10 rounded-lg bg-burgundy hover:bg-burgundy-hover text-ink text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-ring"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        <span>Book Appointment</span>
      </a>
    </div>
  );
}

function DoctorMobileItem({ doctor }: { doctor: DoctorEntry }) {
  const waUrl = getDepartmentWhatsAppUrl({
    department: doctor.whatsappDepartment,
    subject: `${doctor.name} (${doctor.speciality})`,
  });

  return (
    <Accordion.Item value={doctor.id}>
      <Accordion.Header>
        <Accordion.Trigger className="group flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-surface transition-colors focus-ring cursor-pointer">
          <div className="min-w-0">
            <div className="font-serif text-base font-medium text-ink truncate">
              {doctor.name}
            </div>
            <div className="flex flex-wrap items-center gap-x-1.5 text-xs mt-0.5">
              <span className="text-burgundy-hover font-medium">{doctor.speciality}</span>
              {doctor.qualification ? (
                <span className="text-ink-muted">· {doctor.qualification}</span>
              ) : null}
            </div>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="font-serif text-lg font-medium text-ink tabular-nums">
              {doctor.fee}
            </span>
            <ChevronDown className="h-4 w-4 text-ink-muted transition-transform duration-200 group-data-[state=open]:rotate-180" />
          </div>
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content className="px-4 pb-4 pt-2.5 bg-surface space-y-3 border-t border-border-dark">
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-ink/90">
            <CalendarDays className="h-3.5 w-3.5 text-burgundy-hover shrink-0" />
            <span>{doctor.days}</span>
          </div>
          {doctor.timings.map((t) => (
            <div key={t.label} className="flex items-center gap-2 text-ink-muted">
              <Clock className="h-3.5 w-3.5 text-burgundy-hover shrink-0" />
              <span>
                <strong className="text-ink">{t.label}:</strong>{" "}
                <span className="tabular-nums">{t.time}</span>
              </span>
            </div>
          ))}
        </div>
        {doctor.note ? (
          <p className="text-[11px] text-ink-muted leading-relaxed">{doctor.note}</p>
        ) : null}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-10 rounded-lg bg-burgundy hover:bg-burgundy-hover text-ink text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-ring"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Book {doctor.name}</span>
        </a>
      </Accordion.Content>
    </Accordion.Item>
  );
}

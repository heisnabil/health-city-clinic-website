"use client";

import React, { useMemo, useState } from "react";
import { Dialog } from "radix-ui";
import { CalendarDays, MessageCircle, X } from "lucide-react";
import { CLINIC_PHONES } from "@/data/clinic";
import { DOCTORS } from "@/data/doctors";
import { DENTAL_OFFERS, OTHER_DENTAL_SERVICES } from "@/data/dental";
import { DIAGNOSTIC_SERVICES } from "@/data/diagnostics";
import {
  type AppointmentDepartment,
  getDepartmentWhatsAppUrl,
} from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface BookingDialogProps {
  defaultDepartment?: AppointmentDepartment;
  defaultSubject?: string;
  trigger: React.ReactNode;
}

const DEPARTMENT_META: Record<
  AppointmentDepartment,
  { label: string; division: string; phone: string; fieldLabel: string }
> = {
  general: {
    label: "General OPD",
    division: CLINIC_PHONES.general.division,
    phone: CLINIC_PHONES.general.display,
    fieldLabel: "Doctor / Speciality",
  },
  dental: {
    label: "Dental Care",
    division: CLINIC_PHONES.dental.division,
    phone: CLINIC_PHONES.dental.display,
    fieldLabel: "Dental Treatment",
  },
  diagnostics: {
    label: "Diagnostics",
    division: CLINIC_PHONES.diagnostics.division,
    phone: CLINIC_PHONES.diagnostics.display,
    fieldLabel: "Required Test",
  },
};

export function BookingDialog({
  defaultDepartment = "general",
  defaultSubject = "",
  trigger,
}: BookingDialogProps) {
  const [open, setOpen] = useState(false);
  const [department, setDepartment] =
    useState<AppointmentDepartment>(defaultDepartment);
  const [patientName, setPatientName] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");

  const subjectOptions = useMemo(() => {
    if (department === "dental") {
      return [
        ...DENTAL_OFFERS.map((o) => `${o.title} (${o.priceLabel})`),
        ...OTHER_DENTAL_SERVICES,
        "General Dental Consultation",
      ];
    }
    if (department === "diagnostics") {
      return DIAGNOSTIC_SERVICES.map((s) =>
        s.listedPrice ? `${s.name} (${s.listedPrice})` : s.name
      );
    }
    return [
      ...DOCTORS.filter((d) => d.whatsappDepartment === "general").map(
        (d) => `${d.name} — ${d.speciality} (${d.fee})`
      ),
      "General Surgery (Enquiry)",
      "Emergency / Home Visit Enquiry",
    ];
  }, [department]);

  const effectiveSubject = subject || subjectOptions[0] || "";
  const whatsappUrl = getDepartmentWhatsAppUrl({
    department,
    patientName: patientName.trim(),
    subject: effectiveSubject,
    preferredDate,
    preferredTime,
  });

  const meta = DEPARTMENT_META[department];

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (next) {
      setDepartment(defaultDepartment);
      setSubject(defaultSubject);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#050304]/80 backdrop-blur-xs" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-1.5rem)] max-w-lg max-h-[92vh] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-surface border border-border-dark shadow-2xl overflow-y-auto outline-none">
          <div className="flex items-start justify-between gap-4 px-6 py-5 bg-obsidian border-b border-border-dark">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-burgundy-hover mb-1">
                <CalendarDays className="h-3.5 w-3.5" />
                <span>WhatsApp Appointment Enquiry</span>
              </div>
              <Dialog.Title className="font-serif text-2xl font-medium text-ink">
                Request an Appointment
              </Dialog.Title>
              <Dialog.Description className="text-xs text-ink-muted mt-1">
                Opens directly in WhatsApp for reception confirmation.
              </Dialog.Description>
            </div>
            <Dialog.Close
              aria-label="Close appointment form"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-dark bg-elevated text-ink hover:border-burgundy-hover transition-colors focus-ring cursor-pointer"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-ink mb-2">
                Select Department
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(["general", "dental", "diagnostics"] as const).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setDepartment(key);
                      setSubject("");
                    }}
                    className={cn(
                      "min-h-[42px] rounded-lg border px-1.5 sm:px-2.5 py-2 text-[11px] sm:text-xs font-semibold transition-colors focus-ring cursor-pointer",
                      department === key
                        ? "bg-burgundy text-ink border-burgundy"
                        : "bg-elevated text-ink-muted border-border-dark hover:text-ink"
                    )}
                  >
                    {DEPARTMENT_META[key].label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-muted">
                Routing to <strong className="text-ink font-medium">{meta.division}</strong> ·{" "}
                <span className="tabular-nums">{meta.phone}</span>
              </p>
            </div>

            <div>
              <label
                htmlFor="booking-subject"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                {meta.fieldLabel}
              </label>
              <select
                id="booking-subject"
                value={effectiveSubject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full h-11 rounded-lg border border-border-strong bg-obsidian px-3 text-sm text-ink focus-ring"
              >
                {subjectOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                Patient Name <span className="text-ink-muted font-normal">(optional)</span>
              </label>
              <input
                id="booking-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter full name"
                className="w-full h-11 rounded-lg border border-border-strong bg-obsidian px-3 text-sm text-ink placeholder:text-ink-muted/60 focus-ring"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Preferred Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-11 rounded-lg border border-border-strong bg-obsidian px-3 text-sm text-ink focus-ring"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-time"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Preferred Time
                </label>
                <select
                  id="booking-time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full h-11 rounded-lg border border-border-strong bg-obsidian px-3 text-sm text-ink focus-ring"
                >
                  <option value="">Any available slot</option>
                  <option value="Morning (8:00 AM – 1:30 PM)">Morning (8:00 AM – 1:30 PM)</option>
                  <option value="Afternoon (2:00 PM – 6:00 PM)">Afternoon (2:00 PM – 6:00 PM)</option>
                  <option value="Evening (6:00 PM – 9:30 PM)">Evening (6:00 PM – 9:30 PM)</option>
                </select>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 w-full h-12 rounded-lg bg-burgundy hover:bg-burgundy-hover text-ink font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors focus-ring"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Continue to WhatsApp Enquiry</span>
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

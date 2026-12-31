"use client";

import React from "react";
import { CalendarDays, MessageCircle } from "lucide-react";
import { BookingDialog } from "@/components/ui/BookingDialog";
import { getDepartmentWhatsAppUrl } from "@/lib/whatsapp";

export function MobileAppointmentBar() {
  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-30 md:hidden border-t border-border-dark bg-obsidian/95 backdrop-blur-md px-3 py-2.5"
      aria-label="Quick appointment actions"
    >
      <div className="grid grid-cols-2 gap-2">
        <BookingDialog
          defaultDepartment="general"
          trigger={
            <button
              type="button"
              className="min-h-[44px] rounded-lg border border-border-strong bg-elevated px-2 text-ink text-[11.5px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:border-burgundy-hover transition-colors focus-ring cursor-pointer"
            >
              <CalendarDays className="h-4 w-4 text-burgundy-hover shrink-0" />
              <span>Book Appointment</span>
            </button>
          }
        />
        <a
          href={getDepartmentWhatsAppUrl({ department: "general" })}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] rounded-lg bg-burgundy hover:bg-burgundy-hover px-2 text-ink text-[11.5px] sm:text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors focus-ring"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>WhatsApp OPD</span>
        </a>
      </div>
    </div>
  );
}

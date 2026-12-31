"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  type AppointmentDepartment,
  getDepartmentWhatsAppUrl,
} from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  department: AppointmentDepartment;
  subject?: string;
  label: string;
  variant?: "primary" | "maroon" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  showIcon?: boolean;
  fullWidth?: boolean;
}

const variantClasses: Record<NonNullable<WhatsAppButtonProps["variant"]>, string> = {
  primary:
    "bg-burgundy text-ink hover:bg-burgundy-hover border border-burgundy",
  maroon:
    "bg-maroon text-ink hover:bg-burgundy border border-burgundy/60",
  outline:
    "bg-elevated text-ink hover:bg-maroon/60 border border-border-strong hover:border-burgundy",
  ghost:
    "bg-transparent text-ink-muted hover:bg-elevated hover:text-ink border border-transparent",
};

const sizeClasses: Record<NonNullable<WhatsAppButtonProps["size"]>, string> = {
  sm: "h-9 px-3.5 text-xs font-semibold gap-1.5 rounded-lg",
  md: "h-10.5 px-4.5 text-sm font-semibold gap-2 rounded-lg",
  lg: "h-12 px-5.5 text-sm font-semibold gap-2 rounded-lg",
};

export function WhatsAppButton({
  department,
  subject = "",
  label,
  variant = "primary",
  size = "md",
  className,
  showIcon = true,
  fullWidth = false,
}: WhatsAppButtonProps) {
  const href = getDepartmentWhatsAppUrl({
    department,
    subject,
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap transition-colors duration-200 focus-ring cursor-pointer",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className
      )}
    >
      {showIcon ? <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} /> : null}
      <span>{label}</span>
    </a>
  );
}

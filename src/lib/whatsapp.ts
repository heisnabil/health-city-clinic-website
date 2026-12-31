import { CLINIC_PHONES } from "@/data/clinic";

export type AppointmentDepartment = "general" | "dental" | "diagnostics";

export function getWhatsAppLink(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, "");
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppBookingOptions {
  department: AppointmentDepartment;
  patientName?: string;
  subject?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export function buildDepartmentMessage({
  department,
  patientName = "",
  subject = "",
  preferredDate = "",
  preferredTime = "",
}: WhatsAppBookingOptions): string {
  if (department === "dental") {
    return [
      "Hello Health City Dental Clinic,",
      "",
      "I would like to enquire about a dental appointment.",
      "",
      `Patient Name: ${patientName}`.trimEnd(),
      `Treatment: ${subject}`.trimEnd(),
      `Preferred Date: ${preferredDate}`.trimEnd(),
      `Preferred Time: ${preferredTime}`.trimEnd(),
      "",
      "Please confirm availability.",
    ].join("\n");
  }

  if (department === "diagnostics") {
    return [
      "Hello Scanhealth Diagnostics,",
      "",
      "I would like to enquire about a diagnostic test.",
      "",
      `Patient Name: ${patientName}`.trimEnd(),
      `Required Test: ${subject}`.trimEnd(),
      `Preferred Date: ${preferredDate}`.trimEnd(),
      `Preferred Time: ${preferredTime}`.trimEnd(),
      "",
      "Please share the availability and details.",
    ].join("\n");
  }

  return [
    "Hello Health City Clinic,",
    "",
    "I would like to book a General OPD appointment.",
    "",
    `Patient Name: ${patientName}`.trimEnd(),
    `Doctor / Speciality: ${subject}`.trimEnd(),
    `Preferred Date: ${preferredDate}`.trimEnd(),
    `Preferred Time: ${preferredTime}`.trimEnd(),
    "",
    "Please confirm availability.",
  ].join("\n");
}

export function getDepartmentPhone(department: AppointmentDepartment): string {
  switch (department) {
    case "dental":
      return CLINIC_PHONES.dental.raw;
    case "diagnostics":
      return CLINIC_PHONES.diagnostics.raw;
    default:
      return CLINIC_PHONES.general.raw;
  }
}

export function getDepartmentWhatsAppUrl(options: WhatsAppBookingOptions): string {
  return getWhatsAppLink(
    getDepartmentPhone(options.department),
    buildDepartmentMessage(options)
  );
}

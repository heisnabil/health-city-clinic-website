import type { AppointmentDepartment } from "@/lib/whatsapp";

export interface DoctorEntry {
  id: string;
  serial: number;
  name: string;
  monogram: string;
  speciality: string;
  departmentKey: string;
  qualification?: string;
  days: string;
  timings: Array<{ label: string; time: string }>;
  fee: string;
  feeNumeric: number;
  whatsappDepartment: AppointmentDepartment;
  artworkSrc?: string;
  artworkAlt?: string;
  note?: string;
}

export const DOCTORS: DoctorEntry[] = [
  {
    id: "dr-md-imran",
    serial: 1,
    name: "Dr. MD Imran",
    monogram: "MI",
    speciality: "General Physician",
    departmentKey: "general-medicine",
    days: "All Days",
    timings: [
      { label: "Morning", time: "10:30 AM – 1:30 PM" },
      { label: "Evening", time: "6:00 PM – 9:30 PM" },
    ],
    fee: "₹200",
    feeNumeric: 200,
    whatsappDepartment: "general",
  },
  {
    id: "dr-varisha",
    serial: 2,
    name: "Dr. Varisha",
    monogram: "DV",
    speciality: "OBS & GYNAE",
    departmentKey: "obs-gynae",
    qualification: "BAMS",
    days: "All Days",
    timings: [
      { label: "Morning", time: "10:30 AM – 1:30 PM" },
      { label: "Evening", time: "6:00 PM – 9:00 PM" },
    ],
    fee: "₹200",
    feeNumeric: 200,
    whatsappDepartment: "general",
    artworkSrc: "/images/doctors/obs-gynae.jpg",
    artworkAlt: "OBS & GYNAE speciality illustration for Dr. Varisha, BAMS",
  },
  {
    id: "dr-gautam-kumar-arora",
    serial: 3,
    name: "Dr. Gautam Kumar Arora",
    monogram: "GA",
    speciality: "ENT Surgeon",
    departmentKey: "ent",
    qualification: "MBBS, DNB (ENT)",
    days: "Monday, Thursday, Saturday",
    timings: [{ label: "Evening", time: "6:00 PM – 8:00 PM" }],
    fee: "₹300",
    feeNumeric: 300,
    whatsappDepartment: "general",
    artworkSrc: "/images/doctors/ent-specialist.jpg",
    artworkAlt: "ENT Specialist graphic for Dr. Gautam Kumar Arora, MBBS, DNB (ENT)",
  },
  {
    id: "dr-dhruv-suri",
    serial: 4,
    name: "Dr. Dhruv Suri",
    monogram: "DS",
    speciality: "Orthopaedic Surgeon",
    departmentKey: "orthopaedics",
    days: "Monday & Wednesday",
    timings: [{ label: "Evening", time: "6:00 PM – 8:00 PM" }],
    fee: "₹400",
    feeNumeric: 400,
    whatsappDepartment: "general",
  },
  {
    id: "dr-karim",
    serial: 5,
    name: "Dr. Karim",
    monogram: "DK",
    speciality: "Pediatrician",
    departmentKey: "paediatrics",
    days: "Monday to Saturday",
    timings: [{ label: "Evening", time: "6:00 PM – 7:00 PM" }],
    fee: "₹400",
    feeNumeric: 400,
    whatsappDepartment: "general",
  },
  {
    id: "dr-supriya-jaglan",
    serial: 6,
    name: "Dr. Supriya Jaglan",
    monogram: "SJ",
    speciality: "Dental Surgeon",
    departmentKey: "dental",
    qualification: "BDS, Implantologist, MIDA",
    days: "Monday to Sunday (Saturday Off)*",
    timings: [
      { label: "Morning", time: "10:00 AM – 2:00 PM" },
      { label: "Evening", time: "6:00 PM – 9:00 PM*" },
    ],
    fee: "₹100",
    feeNumeric: 100,
    whatsappDepartment: "dental",
    note: "*Timetable notes Saturday Off and evening hours until 9:00 PM (dental posters print 9:30 PM). Official rate list shows ₹200 with 50% discount advertised. Please confirm via WhatsApp.",
  },
  {
    id: "dr-shradha",
    serial: 7,
    name: "Dr. Shradha",
    monogram: "DS",
    speciality: "Psychiatrist",
    departmentKey: "psychiatry",
    days: "Saturday",
    timings: [{ label: "Afternoon", time: "3:00 PM – 5:00 PM" }],
    fee: "₹500",
    feeNumeric: 500,
    whatsappDepartment: "general",
  },
  {
    id: "dr-himanshu",
    serial: 8,
    name: "Dr. Himanshu",
    monogram: "DH",
    speciality: "General Physician",
    departmentKey: "general-medicine",
    days: "Monday to Friday",
    timings: [{ label: "Afternoon", time: "2:00 PM – 6:00 PM" }],
    fee: "₹200",
    feeNumeric: 200,
    whatsappDepartment: "general",
  },
];

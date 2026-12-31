export interface EmergencyService {
  name: string;
  price: string;
  note?: string;
}

export interface ProcedureRate {
  service: string;
  clinic: string;
  home: string;
  note?: string;
}

export interface SpecialisedRate {
  service: string;
  price: string;
  note?: string;
}

export interface ConsultationRate {
  speciality: string;
  fee: string;
  note?: string;
}

export const EMERGENCY_AND_HOME_SERVICES: EmergencyService[] = [
  {
    name: "Home Visit",
    price: "₹1,000",
    note: "Advance payment · Excludes super-specialists",
  },
  {
    name: "Emergency Fee",
    price: "₹500",
  },
  {
    name: "Short Stay Charges",
    price: "₹600",
    note: "Up to 4 hours",
  },
  {
    name: "Night Emergency Fee",
    price: "₹800 + ₹400",
    note: "10:30 PM – 8:30 AM · ₹400 nursing charge extra",
  },
  {
    name: "CTG / NST",
    price: "₹600",
    note: "During OPD hours",
  },
  {
    name: "ECG",
    price: "₹250",
    note: "During working hours",
  },
];

export const PROCEDURES_AND_NURSING: ProcedureRate[] = [
  {
    service: "Foley's Catheterisation",
    clinic: "₹1,000",
    home: "₹1,600",
    note: "With consumables",
  },
  {
    service: "Silicon Catheterisation",
    clinic: "₹1,300",
    home: "₹2,000",
    note: "With consumables",
  },
  {
    service: "Ryle's Tube",
    clinic: "₹600",
    home: "₹800",
    note: "With consumables",
  },
  {
    service: "Dressing",
    clinic: "₹50 minimum",
    home: "₹300 minimum",
  },
  {
    service: "Blood Pressure (BP)",
    clinic: "₹20",
    home: "₹200",
  },
  {
    service: "Random Blood Sugar (RBS)",
    clinic: "₹40",
    home: "₹200",
  },
  {
    service: "Injection",
    clinic: "₹20 (outside medicine)",
    home: "₹200",
  },
  {
    service: "IV Cannula Insertion",
    clinic: "₹100 outpatient / NIL inpatient",
    home: "₹300",
    note: "NIL rate applies to inpatient clinic stays only — home service is ₹300.",
  },
  {
    service: "Adult Blood Sample Collection",
    clinic: "₹0",
    home: "₹300",
  },
  {
    service: "Children (0–5 yrs) Blood Sample Collection",
    clinic: "₹100",
    home: "₹300",
  },
];

export const SPECIALISED_PROCEDURES_AND_DIAGNOSTICS: SpecialisedRate[] = [
  {
    service: "Nebulisation",
    price: "₹50–60 per sitting",
    note: "New mask: ₹25 extra if applicable (verify at reception; printed poster reads ₹250/-)",
  },
  {
    service: "Oxygen Inhalation",
    price: "Free up to 30 minutes",
    note: "Oxygen mask cost charged separately",
  },
  {
    service: "IVP",
    price: "₹1,800",
  },
  {
    service: "PRP Hair Treatment",
    price: "₹2,000 per sitting",
  },
  {
    service: "Blood Transfusion",
    price: "₹1,000 per unit",
    note: "Complication-related drugs extra",
  },
  {
    service: "Albumin Infusion",
    price: "₹600 per bottle",
  },
  {
    service: "X-Ray Single Photo, Single Film",
    price: "₹350",
  },
  {
    service: "X-Ray Double Photo, Single Film",
    price: "₹550",
  },
  {
    service: "Ear Cleaning by ENT Surgeon",
    price: "₹600",
    note: "Suction cleaning (कान की सक्शन द्वारा सफाई)",
  },
  {
    service: "Uroflowmetry",
    price: "₹600",
  },
  {
    service: "Endoscopy by ENT Surgeon",
    price: "₹600",
    note: "Ear or throat endoscopy (कान या गले की एंडोस्कोपी)",
  },
];

export const CONSULTATION_FEES: ConsultationRate[] = [
  { speciality: "General Medicine", fee: "₹200" },
  { speciality: "OBS & GYNAE", fee: "₹200" },
  {
    speciality: "General Surgeon",
    fee: "₹400",
    note: "Listed on official rate chart; confirm visiting doctor availability at reception.",
  },
  {
    speciality: "Dental Surgeon",
    fee: "₹200",
    note: "50% discount advertised on rate list; doctors timetable lists ₹100.",
  },
  { speciality: "Orthopaedic Surgeon", fee: "₹400" },
  { speciality: "Pediatrician", fee: "₹400" },
  { speciality: "ENT Surgeon", fee: "₹300" },
  { speciality: "Psychiatrist", fee: "₹500" },
];

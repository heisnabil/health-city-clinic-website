export interface DiagnosticService {
  id: string;
  name: string;
  shortDesc?: string;
  listedPrice?: string;
  iconKey:
    | "droplet"
    | "test-tube"
    | "scan"
    | "activity"
    | "heart-pulse"
    | "chart-line"
    | "ear";
}

export const DIAGNOSTIC_SERVICES: DiagnosticService[] = [
  {
    id: "blood-test",
    name: "Blood Test",
    shortDesc: "Clinic collection: adults ₹0, children 0–5 yrs ₹100 · Home: ₹300.",
    iconKey: "droplet",
  },
  {
    id: "urine-test",
    name: "Urine Test",
    shortDesc: "Routine diagnostic urine testing.",
    iconKey: "test-tube",
  },
  {
    id: "x-ray",
    name: "X-Ray",
    shortDesc: "Single photo ₹350 · Double photo ₹550 (single film).",
    listedPrice: "₹350 / ₹550",
    iconKey: "scan",
  },
  {
    id: "hsg",
    name: "HSG (Hysterosalpingography)",
    shortDesc: "Specialised diagnostic imaging.",
    iconKey: "activity",
  },
  {
    id: "ecg",
    name: "ECG",
    shortDesc: "Performed during clinic working hours.",
    listedPrice: "₹250",
    iconKey: "heart-pulse",
  },
  {
    id: "ivp",
    name: "IVP",
    shortDesc: "Intravenous pyelography imaging.",
    listedPrice: "₹1,800",
    iconKey: "scan",
  },
  {
    id: "uroflowmetry",
    name: "Uroflowmetry",
    shortDesc: "Non-invasive urine flow speed and bladder function test.",
    listedPrice: "₹600",
    iconKey: "chart-line",
  },
  {
    id: "ctg",
    name: "CTG / NST",
    shortDesc: "Available during OPD hours.",
    listedPrice: "₹600",
    iconKey: "activity",
  },
  {
    id: "throat-endoscopy",
    name: "Throat Endoscopy",
    shortDesc: "Throat and voice box inspection by Dr. Gautam Kumar Arora.",
    listedPrice: "₹600",
    iconKey: "ear",
  },
  {
    id: "nasal-endoscopy",
    name: "Nasal Endoscopy",
    shortDesc: "Diagnostic nasal endoscopy by ENT Surgeon.",
    listedPrice: "₹600",
    iconKey: "ear",
  },
];

export const DIAGNOSTIC_POSTERS = [
  {
    id: "uroflowmetry-english",
    title: "Uroflowmetry Test (English)",
    subtitle: "₹600 · Quick, non-invasive urine flow test",
    src: "/images/diagnostics/uroflowmetry-english.jpg",
    alt: "Health City Clinic Uroflowmetry Test English poster listing Rs 600",
  },
  {
    id: "uroflowmetry-hindi",
    title: "यूरोफ्लोमेट्री जाँच (Hindi)",
    subtitle: "Hindi guide — benefits, indications & procedure",
    src: "/images/diagnostics/uroflowmetry-hindi.jpg",
    alt: "Health City Clinic Uroflowmetry Hindi informational poster",
  },
  {
    id: "ent-endoscopy",
    title: "ENT Endoscopy Poster",
    subtitle: "Throat & voice box · Dr. Gautam Kumar Arora · ₹600",
    src: "/images/diagnostics/ent-endoscopy.jpg",
    alt: "ENT Endoscopy poster by Dr. Gautam Arora, MBBS, DNB (ENT) at Rs 600",
  },
] as const;

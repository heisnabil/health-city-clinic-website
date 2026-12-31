export const CLINIC_INFO = {
  name: "Health City Clinic",
  nameHindi: "हेल्थ सिटी क्लिनिक",
  tagline: "Your Health... Our Priority.",
  dentalDivision: "Health City Dental Clinic",
  dentalTagline: "Gentle care for your precious smile",
  diagnosticsDivision: "Scanhealth Diagnostics",
  locationShort: "Badarpur, New Delhi",
  addressDisplay: "Dharamvir Market, Badarpur, New Delhi",
  addressAuditNote:
    "Dental promotional posters list 'Dharamvir Market, Badarpur, South Delhi', while the Hindi Uroflowmetry poster prints 'धर्मवीर मार्केट, बुद्ध विहार, बदरपुर, नई दिल्ली' (Budh Vihar, Badarpur). Please confirm the exact landmark and street address via WhatsApp before visiting.",
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Dharamvir+Market%2C+Badarpur%2C+New+Delhi",
  workingHours: "8:00 AM – 10:30 PM",
  workingHoursNote: "Daily clinic hours. Individual doctor OPD timings vary.",
  logoSrc: "/images/logo/health-city-logo.jpg",
} as const;

export const CLINIC_PHONES = {
  general: {
    raw: "919870326962",
    display: "+91 98703 26962",
    label: "General OPD",
    division: "Health City Clinic",
  },
  dental: {
    raw: "917068035272",
    display: "+91 70680 35272",
    label: "Dental Care",
    division: "Health City Dental Clinic",
  },
  diagnostics: {
    raw: "919625975569",
    display: "+91 96259 75569",
    label: "Diagnostics",
    division: "Scanhealth Diagnostics",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Departments", href: "#departments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Dental Care", href: "#dental" },
  { label: "Diagnostics", href: "#diagnostics" },
  { label: "Services", href: "#services" },
  { label: "Rates", href: "#rates" },
  { label: "Contact", href: "#contact" },
] as const;

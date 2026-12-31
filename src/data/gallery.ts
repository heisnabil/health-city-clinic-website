export interface GalleryItem {
  id: string;
  title: string;
  category: "Clinic" | "Dental" | "Diagnostics" | "Doctors";
  description: string;
  src: string;
  alt: string;
  aspect: "portrait" | "landscape";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "doctors-schedule",
    title: "Doctors Duty Schedule",
    category: "Clinic",
    description: "Official timetable displaying all 8 doctors, OPD days, timings, and consultation fees.",
    src: "/images/clinic/doctors-schedule.jpg",
    alt: "Health City Clinic Doctors Duty Schedule poster",
    aspect: "portrait",
  },
  {
    id: "official-rate-list",
    title: "Official Clinic Rate List",
    category: "Clinic",
    description: "Rates & Charges sheet covering consultations, emergency care, nursing procedures, and diagnostics.",
    src: "/images/clinic/official-rate-list.jpg",
    alt: "Health City Clinic Official Rate List poster",
    aspect: "portrait",
  },
  {
    id: "dental-rct",
    title: "Root Canal Treatment (RCT)",
    category: "Dental",
    description: "Bilingual promotional poster featuring ₹2,400 RCT offer and other dental services.",
    src: "/images/dental/root-canal-treatment.jpg",
    alt: "Root Canal Treatment promotional poster at Health City Dental Clinic",
    aspect: "portrait",
  },
  {
    id: "dental-dentures",
    title: "Complete Dentures",
    category: "Dental",
    description: "Promotional poster highlighting complete dentures starting at ₹15,000.",
    src: "/images/dental/complete-denture.jpg",
    alt: "Complete Dentures promotional poster at Health City Dental Clinic",
    aspect: "portrait",
  },
  {
    id: "dental-braces",
    title: "Teeth Braces Treatment",
    category: "Dental",
    description: "Metal braces starting at ₹25,000+ with easy instalments advertised.",
    src: "/images/dental/braces-treatment.jpg",
    alt: "Metal Braces promotional poster at Health City Dental Clinic",
    aspect: "portrait",
  },
  {
    id: "dental-scaling",
    title: "Teeth Scaling & Polishing",
    category: "Dental",
    description: "Scaling & polishing advertised at ₹800 for plaque and stain removal.",
    src: "/images/dental/scaling-polishing.jpg",
    alt: "Teeth Scaling and Polishing poster at Health City Dental Clinic",
    aspect: "portrait",
  },
  {
    id: "dental-kids",
    title: "Kids Dental Care",
    category: "Dental",
    description: "Cavities and pulpectomy care for children advertised at ₹1,600.",
    src: "/images/dental/kids-dental-care.jpg",
    alt: "Kids Dental Care poster at Health City Dental Clinic",
    aspect: "portrait",
  },
  {
    id: "diag-uroflow-en",
    title: "Uroflowmetry Test (English)",
    category: "Diagnostics",
    description: "English overview of the non-invasive ₹600 uroflowmetry test.",
    src: "/images/diagnostics/uroflowmetry-english.jpg",
    alt: "Uroflowmetry Test English poster at Health City Clinic",
    aspect: "landscape",
  },
  {
    id: "diag-uroflow-hi",
    title: "यूरोफ्लोमेट्री जाँच (Hindi)",
    category: "Diagnostics",
    description: "Hindi patient guide explaining benefits, indications, and how uroflowmetry works.",
    src: "/images/diagnostics/uroflowmetry-hindi.jpg",
    alt: "Uroflowmetry Hindi informational poster at Health City Clinic",
    aspect: "portrait",
  },
  {
    id: "diag-ent-endoscopy",
    title: "ENT Endoscopy",
    category: "Diagnostics",
    description: "Throat and voice box endoscopy poster for Dr. Gautam Kumar Arora at ₹600.",
    src: "/images/diagnostics/ent-endoscopy.jpg",
    alt: "ENT Endoscopy poster by Dr. Gautam Arora at Health City Clinic",
    aspect: "portrait",
  },
  {
    id: "doc-ent",
    title: "ENT Specialist Graphic",
    category: "Doctors",
    description: "Original clinic graphic for Dr. Gautam Kumar Arora (MBBS, DNB ENT).",
    src: "/images/doctors/ent-specialist.jpg",
    alt: "ENT Specialist graphic for Dr. Gautam Kumar Arora",
    aspect: "landscape",
  },
  {
    id: "doc-gynae",
    title: "OBS & GYNAE Graphic",
    category: "Doctors",
    description: "Original clinic graphic for Dr. Varisha (BAMS).",
    src: "/images/doctors/obs-gynae.jpg",
    alt: "OBS & GYNAE graphic for Dr. Varisha",
    aspect: "landscape",
  },
];

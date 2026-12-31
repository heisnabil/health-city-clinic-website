export interface MedicalDepartment {
  id: string;
  name: string;
  shortDesc: string;
  iconKey:
    | "stethoscope"
    | "venus"
    | "activity"
    | "dental"
    | "bone"
    | "baby"
    | "ear"
    | "brain";
  targetHref: string;
  doctorSummary: string;
  feeLabel: string;
}

export const MEDICAL_DEPARTMENTS: MedicalDepartment[] = [
  {
    id: "general-medicine",
    name: "General Medicine",
    shortDesc: "Adult acute and routine outpatient care.",
    iconKey: "stethoscope",
    targetHref: "#doctors",
    doctorSummary: "Dr. MD Imran · Dr. Himanshu",
    feeLabel: "₹200",
  },
  {
    id: "obs-gynae",
    name: "OBS & GYNAE",
    shortDesc: "Obstetrics and gynaecological consultations.",
    iconKey: "venus",
    targetHref: "#doctors",
    doctorSummary: "Dr. Varisha (BAMS)",
    feeLabel: "₹200",
  },
  {
    id: "general-surgery",
    name: "General Surgery",
    shortDesc: "Enquire at reception for surgeon availability.",
    iconKey: "activity",
    targetHref: "#rates",
    doctorSummary: "Confirm at reception",
    feeLabel: "₹400",
  },
  {
    id: "dental",
    name: "Dental Surgery",
    shortDesc: "Restorative, preventive, and paediatric dental care.",
    iconKey: "dental",
    targetHref: "#dental",
    doctorSummary: "Dr. Supriya Jaglan",
    feeLabel: "₹100*",
  },
  {
    id: "orthopaedics",
    name: "Orthopaedics",
    shortDesc: "Bone, joint, and musculoskeletal consultations.",
    iconKey: "bone",
    targetHref: "#doctors",
    doctorSummary: "Dr. Dhruv Suri · Mon & Wed",
    feeLabel: "₹400",
  },
  {
    id: "paediatrics",
    name: "Paediatrics",
    shortDesc: "Outpatient consultations for infants and children.",
    iconKey: "baby",
    targetHref: "#doctors",
    doctorSummary: "Dr. Karim · Mon–Sat",
    feeLabel: "₹400",
  },
  {
    id: "ent",
    name: "ENT",
    shortDesc: "Ear, nose, throat care, suction cleaning, and endoscopy.",
    iconKey: "ear",
    targetHref: "#doctors",
    doctorSummary: "Dr. Gautam Kumar Arora",
    feeLabel: "₹300",
  },
  {
    id: "psychiatry",
    name: "Psychiatry",
    shortDesc: "Scheduled Saturday afternoon consultations.",
    iconKey: "brain",
    targetHref: "#doctors",
    doctorSummary: "Dr. Shradha · Saturday",
    feeLabel: "₹500",
  },
];

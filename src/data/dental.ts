export interface DentalOffer {
  id: string;
  title: string;
  priceLabel: string;
  pricePrefix?: string;
  summary: string;
  highlights: string[];
  posterSrc: string;
  posterAlt: string;
  promoNote?: string;
  featured?: boolean;
}

export const DENTAL_OFFERS: DentalOffer[] = [
  {
    id: "root-canal-treatment",
    title: "Root Canal Treatment (RCT)",
    priceLabel: "₹2,400",
    summary:
      "Endodontic care to relieve pain, stop infection spread, and save the natural tooth.",
    highlights: [
      "Free X-ray (advertised on poster)",
      "Free consultation (advertised on poster)",
    ],
    posterSrc: "/images/dental/root-canal-treatment.jpg",
    posterAlt: "Health City Dental Clinic Root Canal Treatment poster at Rs 2400",
    promoNote: "Limited-time promotional advertisement — confirm validity on WhatsApp.",
    featured: true,
  },
  {
    id: "complete-dentures",
    title: "Complete Dentures",
    pricePrefix: "Starting at",
    priceLabel: "₹15,000",
    summary: "Full-arch dentures for natural appearance and easier chewing.",
    highlights: [
      "Natural look & comfort",
      "Custom precision fit",
    ],
    posterSrc: "/images/dental/complete-denture.jpg",
    posterAlt: "Health City Dental Clinic Complete Denture poster starting at Rs 15,000",
  },
  {
    id: "metal-braces",
    title: "Metal Braces",
    priceLabel: "₹25,000+",
    summary: "Orthodontic alignment with easy instalments advertised.",
    highlights: [
      "Easy instalments available",
      "Free consultation (advertised)",
    ],
    posterSrc: "/images/dental/braces-treatment.jpg",
    posterAlt: "Health City Dental Clinic Metal Braces treatment poster starting at Rs 25,000+",
    promoNote: "Confirm consultation terms and instalment plan at the dental desk.",
  },
  {
    id: "scaling-polishing",
    title: "Teeth Scaling & Polishing",
    priceLabel: "₹800",
    summary: "Professional cleaning for plaque, stain removal, and gum health.",
    highlights: [
      "Gentle cleaning procedure",
      "Fresh breath & healthier gums",
    ],
    posterSrc: "/images/dental/scaling-polishing.jpg",
    posterAlt: "Health City Dental Clinic Teeth Scaling and Polishing poster at Rs 800",
  },
  {
    id: "kids-dental-care",
    title: "Kids Dental Care",
    priceLabel: "₹1,600",
    summary: "Cavities and pulpectomy care to preserve primary (milk) teeth.",
    highlights: [
      "Cavities & pulpectomy care",
      "Kid-friendly approach",
    ],
    posterSrc: "/images/dental/kids-dental-care.jpg",
    posterAlt: "Health City Dental Clinic Kids Dental Care poster at Rs 1,600",
  },
];

export const OTHER_DENTAL_SERVICES = [
  "Dental Implants",
  "Cosmetic Dentistry",
  "Orthodontic Treatment",
  "Teeth Whitening",
  "Paediatric Dentistry",
] as const;

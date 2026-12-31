import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";
import { CLINIC_INFO, CLINIC_PHONES } from "@/data/clinic";
import { MotionProvider } from "@/components/ui/MotionPrimitives";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_URL = "https://ourclinic.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Health City Clinic, Badarpur, New Delhi | Doctors, Dental & Diagnostics",
  description:
    "Visit Health City Clinic in Badarpur, New Delhi for specialist consultations, dental treatments at Health City Dental Clinic and diagnostic facilities at Scanhealth Diagnostics. WhatsApp appointments available.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: SITE_URL,
    title:
      "Health City Clinic, Badarpur, New Delhi | Doctors, Dental & Diagnostics",
    description:
      "Visit Health City Clinic in Badarpur, New Delhi for specialist consultations, dental treatments at Health City Dental Clinic and diagnostic facilities at Scanhealth Diagnostics.",
    type: "website",
    locale: "en_IN",
    siteName: CLINIC_INFO.name,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: CLINIC_INFO.name,
      inLanguage: "en-IN",
    },
    {
      "@type": "MedicalClinic",
      "@id": `${SITE_URL}/#clinic`,
      name: CLINIC_INFO.name,
      alternateName: CLINIC_INFO.nameHindi,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${CLINIC_INFO.logoSrc}`,
      image: `${SITE_URL}${CLINIC_INFO.logoSrc}`,
      telephone: CLINIC_PHONES.general.display,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "08:00",
          closes: "22:30",
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dharamvir Market",
        addressLocality: "Badarpur",
        addressRegion: "New Delhi",
        addressCountry: "IN",
      },
      department: [
        {
          "@type": "Dentist",
          "@id": `${SITE_URL}/#dental`,
          name: CLINIC_INFO.dentalDivision,
          url: `${SITE_URL}/#dental`,
          telephone: CLINIC_PHONES.dental.display,
        },
        {
          "@type": "DiagnosticLab",
          "@id": `${SITE_URL}/#diagnostics`,
          name: CLINIC_INFO.diagnosticsDivision,
          url: `${SITE_URL}/#diagnostics`,
          telephone: CLINIC_PHONES.diagnostics.display,
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${newsreader.variable}`}
    >
      <body className="antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

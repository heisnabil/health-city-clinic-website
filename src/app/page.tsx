import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileAppointmentBar } from "@/components/layout/MobileAppointmentBar";
import { Hero } from "@/components/sections/Hero";
import { DepartmentNavigation } from "@/components/sections/DepartmentNavigation";
import { MedicalDepartments } from "@/components/sections/MedicalDepartments";
import { DoctorsDirectory } from "@/components/sections/DoctorsDirectory";
import { DentalCare } from "@/components/sections/DentalCare";
import { Diagnostics } from "@/components/sections/Diagnostics";
import { MedicalServices } from "@/components/sections/MedicalServices";
import { PricingSection } from "@/components/sections/PricingSection";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <DepartmentNavigation />
        <MedicalDepartments />
        <DoctorsDirectory />
        <DentalCare />
        <Diagnostics />
        <MedicalServices />
        <PricingSection />
        <Gallery />
        <Contact />
      </main>

      <Footer />
      <MobileAppointmentBar />
    </div>
  );
}

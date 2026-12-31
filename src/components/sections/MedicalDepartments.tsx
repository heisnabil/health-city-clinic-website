"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { MEDICAL_DEPARTMENTS } from "@/data/departments";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DepartmentIcon } from "@/components/ui/DepartmentIcon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/MotionPrimitives";

export function MedicalDepartments() {
  return (
    <section className="bg-obsidian border-b border-border-dark py-14 lg:py-20">
      <div className="editorial-container">
        <Reveal>
          <SectionHeading
            eyebrow="Medical Specialities"
            title="Speciality departments"
            description="Eight clinical departments across outpatient, surgical enquiry, dental, and specialist schedules."
          />
        </Reveal>

        <StaggerGroup
          staggerDelay={0.045}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-border-dark bg-surface rounded-xl overflow-hidden"
        >
          {MEDICAL_DEPARTMENTS.map((dept) => (
            <StaggerItem key={dept.id}>
              <a
                href={dept.targetHref}
                className="group flex h-full flex-col justify-between p-5 border-r border-b border-border-dark hover:bg-elevated transition-colors duration-200 focus-ring"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="transition-transform duration-200 group-hover:scale-110">
                      <DepartmentIcon
                        iconKey={dept.iconKey}
                        className="h-4.5 w-4.5 text-burgundy-hover"
                      />
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                  </div>
                  <h3 className="font-serif text-[1.18rem] font-medium text-ink leading-snug">
                    {dept.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {dept.shortDesc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border-dark/80 text-xs text-ink-muted group-hover:text-ink transition-colors truncate">
                  {dept.doctorSummary}
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-3.5 text-xs text-ink-muted">
          General Surgery appears on the official clinic consultation fee schedule (₹400);
          no named General Surgeon is listed on the current timetable—confirm availability at reception.
        </p>
      </div>
    </section>
  );
}

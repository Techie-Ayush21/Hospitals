import { motion } from 'framer-motion';
import {
  Ambulance,
  ArrowRight,
  Baby,
  Bone,
  Brain,
  Microscope,
  Stethoscope,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import type { DepartmentIconKey } from '../data/hospitalData';
import {
  revealUpVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from '../utils/clinicalMotion';

interface SpecialitiesSectionProps {
  onSelectDepartment: (departmentId: string) => void;
}

const iconMap: Record<DepartmentIconKey, LucideIcon> = {
  bone: Bone,
  brain: Brain,
  baby: Baby,
  stethoscope: Stethoscope,
  ambulance: Ambulance,
  microscope: Microscope,
};

export function SpecialitiesSection({ onSelectDepartment }: SpecialitiesSectionProps) {
  return (
    <section
      id="specialities"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          variants={revealUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="max-w-2xl"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D7A7A]">
            Medical Specialities
          </p>
          <h2 className="mt-2 font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.2] text-[#0F2A44]">
            Departments &amp; Clinical Care
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#475569]">
            Dedicated outpatient and inpatient units designed for clear diagnosis, practical treatment plans, and coordinated follow-up care in Panipat.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {hospitalData.departments.map((dept) => {
            const Icon = iconMap[dept.icon];
            const isEmergency = dept.id === 'trauma-emergency';

            return (
              <motion.article
                key={dept.id}
                variants={revealUpVariants}
                className="clinical-card group flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-white p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg border ${
                        isEmergency
                          ? 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                          : 'bg-[#F0FDFA] border-[#CCFBF1] text-[#0D7A7A]'
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.65} />
                    </div>
                    {isEmergency && (
                      <span className="inline-flex items-center rounded bg-[#B91C1C] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                        24x7 Unit
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-heading text-[20px] font-semibold text-[#0F2A44] leading-snug">
                    {dept.name}
                  </h3>

                  <p className="mt-2.5 text-[16px] leading-[1.6] text-[#475569]">
                    {dept.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
                  <button
                    type="button"
                    onClick={() => onSelectDepartment(dept.id)}
                    className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0D7A7A] hover:text-[#0A6363] transition-colors cursor-pointer"
                  >
                    <span>Book for this department</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={2}
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

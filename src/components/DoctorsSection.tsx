import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, GraduationCap } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import type { Doctor } from '../data/hospitalData';
import {
  revealUpVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from '../utils/clinicalMotion';
import { WhatsAppIcon } from './WhatsAppIcon';

interface DoctorsSectionProps {
  onSelectDoctor: (doctor: Doctor) => void;
}

function DoctorPortrait({ doctor }: { doctor: Doctor }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div
        className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#EEF2F6] text-[#0F2A44]"
        role="img"
        aria-label={doctor.photoAlt}
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#CBD5E1] bg-white font-heading text-[24px] font-semibold text-[#0F2A44]">
          {doctor.initials}
        </div>
        <span className="mt-2.5 text-[13px] font-medium text-[#475569]">
          {doctor.departmentLabel}
        </span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F6]">
      <img
        src={doctor.photoJpg}
        alt={doctor.photoAlt}
        width={800}
        height={600}
        decoding="async"
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export function DoctorsSection({ onSelectDoctor }: DoctorsSectionProps) {
  return (
    <section
      id="doctors"
      className="bg-[#F8FAFC] border-y border-[#E2E8F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          variants={revealUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D7A7A]">
              Medical Team
            </p>
            <h2 className="mt-2 font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.2] text-[#0F2A44]">
              Our Doctors &amp; Specialists
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#475569]">
              Consult directly with qualified specialists committed to thorough examinations, plain-language explanations, and responsible medical advice.
            </p>
          </div>
          <p className="text-[14px] text-[#475569] md:text-right max-w-xs">
            Timings may adjust for emergency surgeries. Reception confirms availability on WhatsApp.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {hospitalData.doctors.map((doctor) => (
            <motion.article
              key={doctor.id}
              variants={revealUpVariants}
              className="clinical-card flex h-full flex-col overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white"
            >
              <div className="relative border-b border-[#E2E8F0]">
                <DoctorPortrait doctor={doctor} />
                <span className="absolute top-3 left-3 inline-flex items-center rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-[12px] font-semibold text-[#0F2A44] shadow-sm">
                  {doctor.departmentLabel}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-[21px] font-semibold text-[#0F2A44] leading-snug">
                  {doctor.name}
                </h3>

                <p className="mt-1.5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0D7A7A]">
                  <GraduationCap className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                  <span>{doctor.qualifications}</span>
                </p>

                <p className="mt-2 text-[15px] font-medium text-[#1E293B]">
                  {doctor.designation}
                </p>

                <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
                  {doctor.focusArea}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex items-start gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[14px] text-[#334155]">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7A7A]" strokeWidth={1.8} />
                    <div>
                      <span className="font-semibold text-[#0F2A44]">OPD: </span>
                      <span>{doctor.opdTimings}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDoctor(doctor)}
                    className="mt-4 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F2A44] px-4 py-2.5 text-[15px] font-semibold text-white hover:bg-[#0D7A7A] transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                    <span>Book with {doctor.name}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

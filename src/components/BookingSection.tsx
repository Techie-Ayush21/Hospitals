import { motion } from 'framer-motion';
import { Clock, PhoneCall } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { revealUpVariants, VIEWPORT_CONFIG } from '../utils/clinicalMotion';
import { AppointmentForm } from './AppointmentForm';

interface BookingSectionProps {
  preselectedDepartmentId: string;
  preselectedDoctorId: string;
  selectionNonce: number;
  highlightNotice: string | null;
}

export function BookingSection({
  preselectedDepartmentId,
  preselectedDoctorId,
  selectionNonce,
  highlightNotice,
}: BookingSectionProps) {
  return (
    <section
      id="book-appointment"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Step-by-Step Reassurance & Direct Helplines */}
          <motion.div
            variants={revealUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-5"
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D7A7A]">
              OPD Appointments
            </p>
            <h2 className="mt-2 font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.2] text-[#0F2A44]">
              Book Your Visit on WhatsApp
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#475569]">
              Skip long phone queues. Share basic patient details below and our reception desk will confirm your consultation timing directly on WhatsApp.
            </p>

            {/* 3-Step Process */}
            <ol className="mt-8 space-y-5">
              {hospitalData.bookingSteps.map((item) => (
                <li key={item.step} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0D7A7A] bg-[#F0FDFA] font-heading text-[14px] font-semibold text-[#0D7A7A]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="font-heading text-[17px] font-semibold text-[#0F2A44] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Reception & Hours Card */}
            <div className="mt-8 rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
              <div className="flex items-start gap-3">
                <PhoneCall
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2A44]"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-[#475569]">
                    Direct Reception Desk
                  </p>
                  <a
                    href={`tel:${hospitalData.receptionPhoneTel}`}
                    className="mt-0.5 block font-heading text-[19px] font-semibold text-[#0F2A44] hover:text-[#0D7A7A] transition-colors"
                  >
                    {hospitalData.receptionPhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#E2E8F0]" />

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7A7A]"
                  strokeWidth={1.75}
                />
                <div className="text-[14px] text-[#334155]">
                  <p className="font-semibold text-[#0F2A44]">OPD Hours</p>
                  <p className="mt-0.5">
                    {hospitalData.opdSchedule.weekday.label}:{' '}
                    {hospitalData.opdSchedule.weekday.hoursText}
                  </p>
                  <p>
                    {hospitalData.opdSchedule.sunday.label}:{' '}
                    {hospitalData.opdSchedule.sunday.hoursText}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#E2E8F0]" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center rounded bg-[#B91C1C] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                  24x7 Emergency
                </span>
                <a
                  href={`tel:${hospitalData.emergencyPhoneTel}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C] px-3.5 py-2 text-[14px] font-semibold text-white hover:bg-[#991B1B] transition-colors"
                >
                  <PhoneCall className="h-4 w-4" strokeWidth={1.8} />
                  <span>Urgent Call: {hospitalData.emergencyPhoneDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Formal Appointment Form Card */}
          <motion.div
            variants={revealUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-7"
          >
            <div
              className={`rounded-[12px] border bg-white p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(15,42,68,0.14)] transition-colors duration-300 ${
                highlightNotice ? 'border-[#0D7A7A]' : 'border-[#CBD5E1]'
              }`}
            >
              <div className="mb-6 pb-4 border-b border-[#E2E8F0]">
                <h3 className="font-heading text-[21px] font-semibold text-[#0F2A44]">
                  OPD Appointment Request Form
                </h3>
                <p className="mt-1 text-[14px] text-[#475569]">
                  Fields marked with <span className="text-[#B91C1C]">*</span> are required for reception confirmation.
                </p>
              </div>

              <AppointmentForm
                idPrefix="inline-booking"
                preselectedDepartmentId={preselectedDepartmentId}
                preselectedDoctorId={preselectedDoctorId}
                selectionNonce={selectionNonce}
                highlightNotice={highlightNotice}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

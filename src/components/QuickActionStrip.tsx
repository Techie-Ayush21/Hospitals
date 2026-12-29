import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck, Clock, MapPin, Navigation } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { CLINICAL_EASE, VIEWPORT_CONFIG } from '../utils/clinicalMotion';

interface QuickActionStripProps {
  onScrollToBooking: () => void;
}

export function QuickActionStrip({ onScrollToBooking }: QuickActionStripProps) {
  return (
    <section
      aria-label="Quick hospital information and actions"
      className="relative z-10 -mt-10 sm:-mt-12 pb-6"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.45, ease: CLINICAL_EASE }}
          className="grid grid-cols-1 overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white shadow-[0_12px_32px_-16px_rgba(15,42,68,0.16)] md:grid-cols-3 md:divide-x md:divide-[#E2E8F0] divide-y divide-[#E2E8F0] md:divide-y-0"
        >
          {/* Card 1: OPD Timings */}
          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0D7A7A]">
                <Clock className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h2 className="font-heading text-[18px] font-semibold text-[#0F2A44]">
                  OPD Timings
                </h2>
                <dl className="mt-2 space-y-1 text-[15px] text-[#475569]">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="font-medium text-[#1E293B]">
                      {hospitalData.opdSchedule.weekday.label}:
                    </dt>
                    <dd className="whitespace-nowrap">{hospitalData.opdSchedule.weekday.hoursText}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="font-medium text-[#1E293B]">
                      {hospitalData.opdSchedule.sunday.label}:
                    </dt>
                    <dd className="whitespace-nowrap">{hospitalData.opdSchedule.sunday.hoursText}</dd>
                  </div>
                </dl>
              </div>
            </div>
            <p className="text-[13px] font-medium text-[#475569]">
              Walk-in registration opens 15 minutes before consultation hours.
            </p>
          </div>

          {/* Card 2: Book an Appointment */}
          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0D7A7A]">
                <CalendarCheck className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <h2 className="font-heading text-[18px] font-semibold text-[#0F2A44]">
                  Book an Appointment
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
                  Instant WhatsApp confirmation from our reception desk. No account or app login required.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onScrollToBooking}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0D7A7A] hover:text-[#0A6363] transition-colors w-fit cursor-pointer"
            >
              <span>Reserve a consultation slot</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          {/* Card 3: Emergency & Location */}
          <div className="p-6 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#B91C1C]">
                <MapPin className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-heading text-[18px] font-semibold text-[#0F2A44]">
                    Emergency &amp; Location
                  </h2>
                  <span className="inline-flex items-center rounded bg-[#B91C1C] px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                    24x7
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
                  {hospitalData.address.shortLine}. {hospitalData.address.landmark}.
                </p>
              </div>
            </div>
            <a
              href={hospitalData.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0F2A44] hover:text-[#0D7A7A] transition-colors w-fit"
            >
              <Navigation className="h-4 w-4" strokeWidth={1.8} />
              <span>Open Google Maps directions</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Clock, PhoneCall, ShieldCheck } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { CLINICAL_EASE } from '../utils/clinicalMotion';
import { getLiveOpdStatus } from '../utils/opdStatus';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const opdStatus = useMemo(() => getLiveOpdStatus(), []);

  return (
    <section
      id="top"
      className="relative bg-[#F8FAFC] border-b border-[#E2E8F0] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Formal Hospital Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: CLINICAL_EASE }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-[#CCFBF1] bg-[#F0FDFA] px-3 py-1.5 text-[13px] font-semibold text-[#0D7A7A]">
              <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.8} />
              <span>{hospitalData.hero.trustBadge}</span>
            </div>

            <h1 className="mt-5 font-heading text-[32px] sm:text-[42px] lg:text-[46px] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0F2A44]">
              {hospitalData.hero.headline}
            </h1>

            <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.65] text-[#475569]">
              {hospitalData.hero.subtext}
            </p>

            {/* Dual Primary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg bg-[#0D7A7A] px-6 py-3 text-[16px] font-semibold text-white hover:bg-[#0A6363] active:bg-[#085252] transition-colors shadow-[0_2px_8px_rgba(13,122,122,0.18)] cursor-pointer"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{hospitalData.hero.primaryCta}</span>
              </button>

              <a
                href={`tel:${hospitalData.receptionPhoneTel}`}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-lg border border-[#0F2A44] bg-white px-6 py-3 text-[16px] font-semibold text-[#0F2A44] hover:bg-[#F1F5F9] transition-colors"
              >
                <PhoneCall className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
                <span>{hospitalData.hero.secondaryCta}</span>
              </a>
            </div>

            {/* Clean Vertical-Divider Trust Metrics Bar */}
            <div className="mt-10 border-t border-[#E2E8F0] pt-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0">
                {hospitalData.hero.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`${
                      idx > 0
                        ? 'sm:border-l sm:border-[#CBD5E1] sm:pl-5 pt-3 border-t border-[#E2E8F0] sm:pt-0 sm:border-t-0'
                        : ''
                    } ${idx < hospitalData.hero.metrics.length - 1 ? 'sm:pr-5' : ''}`}
                  >
                    <p className="font-heading text-[15px] font-semibold text-[#0F2A44] leading-snug">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#475569] leading-snug">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Clinical Photography + Live OPD Status Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: CLINICAL_EASE }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="relative">
              <div className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-[#E2E8F0] shadow-[0_14px_36px_-18px_rgba(15,42,68,0.22)]">
                <img
                  src={hospitalData.hero.imageJpg}
                  alt={hospitalData.hero.imageAlt}
                  width={1152}
                  height={864}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
              </div>

              {/* Neat Floating OPD Status Info Card */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-3.5 sm:left-3.5 sm:max-w-[360px] rounded-[10px] border border-[#E2E8F0] bg-white px-3.5 py-3 shadow-[0_8px_24px_-8px_rgba(15,42,68,0.2)]">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] text-[#0D7A7A]">
                    <Clock className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          opdStatus.isOpen ? 'bg-[#0D7A7A]' : 'bg-[#64748B]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-[11.5px] font-semibold uppercase tracking-wider text-[#475569]">
                        {opdStatus.isOpen ? 'OPD Currently Open' : 'OPD Closed Now'}
                      </span>
                    </div>
                    <p className="mt-0.5 font-heading text-[14.5px] font-semibold text-[#0F2A44] leading-snug sm:whitespace-nowrap">
                      {opdStatus.headline}
                    </p>
                    <p className="mt-0.5 text-[13px] text-[#475569] leading-snug">
                      {opdStatus.subline}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

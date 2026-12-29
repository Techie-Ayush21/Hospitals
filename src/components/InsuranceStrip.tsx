import { motion } from 'framer-motion';
import { FileCheck2, ShieldCheck } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { revealUpVariants, VIEWPORT_CONFIG } from '../utils/clinicalMotion';

export function InsuranceStrip() {
  return (
    <section
      id="insurance"
      className="bg-white border-b border-[#E2E8F0] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          variants={revealUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D7A7A]">
                Cashless Care
              </p>
              <h2 className="mt-1.5 font-heading text-[26px] sm:text-[30px] font-semibold text-[#0F2A44]">
                {hospitalData.insurance.heading}
              </h2>
              <p className="mt-2 text-[16px] leading-relaxed text-[#475569]">
                {hospitalData.insurance.subtext}
              </p>
            </div>
          </div>

          <div
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
            role="list"
            aria-label="Accepted cashless insurance partners and TPAs"
          >
            {hospitalData.insurance.partners.map((partner) => (
              <div
                key={partner.id}
                role="listitem"
                className="flex flex-col items-center justify-center rounded-[10px] border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-5 text-center transition-colors hover:border-[#0D7A7A] hover:bg-white"
              >
                <ShieldCheck
                  className="h-5 w-5 text-[#475569]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span className="mt-2 font-heading text-[16px] font-semibold tracking-[-0.01em] text-[#0F2A44]">
                  {partner.name}
                </span>
                <span className="mt-0.5 text-[12px] font-medium text-[#475569]">
                  {partner.category}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start sm:items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-[15px] text-[#334155]">
            <FileCheck2 className="mt-0.5 sm:mt-0 h-5 w-5 shrink-0 text-[#0D7A7A]" strokeWidth={1.75} />
            <p className="italic">{hospitalData.insurance.deskNote}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

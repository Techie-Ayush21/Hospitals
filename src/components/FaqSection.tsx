import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { CLINICAL_EASE, revealUpVariants, VIEWPORT_CONFIG } from '../utils/clinicalMotion';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(hospitalData.faqs[0]?.id ?? null);

  return (
    <section
      id="faqs"
      className="bg-[#F8FAFC] border-y border-[#E2E8F0] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          variants={revealUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="text-center"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D7A7A]">
            Patient Information
          </p>
          <h2 className="mt-2 font-heading text-[26px] sm:text-[32px] font-semibold text-[#0F2A44]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-[16px] text-[#475569]">
            Clear answers on appointments, insurance assistance, and visiting the hospital.
          </p>
        </motion.div>

        <div className="mt-8 divide-y divide-[#E2E8F0] overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white">
          {hospitalData.faqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  id={`trigger-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span className="font-heading text-[16px] sm:text-[17px] font-semibold text-[#0F2A44] leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0D7A7A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.8}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${item.id}`}
                      role="region"
                      aria-labelledby={`trigger-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: CLINICAL_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-[16px] leading-relaxed text-[#475569]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

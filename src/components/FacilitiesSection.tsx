import { motion } from 'framer-motion';
import {
  Accessibility,
  BedDouble,
  Check,
  ParkingSquare,
  Pill,
  ScanLine,
  ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import type { FacilityIconKey } from '../data/hospitalData';
import {
  revealUpVariants,
  staggerContainerVariants,
  VIEWPORT_CONFIG,
} from '../utils/clinicalMotion';

const facilityIconMap: Record<FacilityIconKey, LucideIcon> = {
  pill: Pill,
  scan: ScanLine,
  bed: BedDouble,
  accessibility: Accessibility,
  parking: ParkingSquare,
  'shield-check': ShieldCheck,
};

export function FacilitiesSection() {
  const [heroPhoto, ...subPhotos] = hospitalData.facilities.photos;

  return (
    <section
      id="facilities"
      className="bg-[#F8FAFC] border-b border-[#E2E8F0] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Clean Editorial Photo Grid */}
          <motion.div
            variants={revealUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-6 space-y-4"
          >
            {heroPhoto && (
              <figure className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white">
                <img
                  src={heroPhoto.srcJpg}
                  alt={heroPhoto.alt}
                  width={1200}
                  height={675}
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />
                <figcaption className="border-t border-[#E2E8F0] px-4 py-2.5 text-[13px] font-medium text-[#475569]">
                  {heroPhoto.caption}
                </figcaption>
              </figure>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {subPhotos.map((photo) => (
                <figure
                  key={photo.id}
                  className="overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white"
                >
                  <img
                    src={photo.srcJpg}
                    alt={photo.alt}
                    width={900}
                    height={675}
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="border-t border-[#E2E8F0] px-4 py-2.5 text-[13px] font-medium text-[#475569]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Structured Amenities Checklist */}
          <motion.div
            variants={revealUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-6"
          >
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D7A7A]">
              Facilities &amp; Patient Care
            </p>
            <h2 className="mt-2 font-heading text-[28px] sm:text-[34px] font-semibold leading-[1.2] text-[#0F2A44]">
              {hospitalData.facilities.heading}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#475569]">
              {hospitalData.facilities.subtext}
            </p>

            <motion.ul
              variants={staggerContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="mt-8 divide-y divide-[#E2E8F0] rounded-[12px] border border-[#E2E8F0] bg-white"
            >
              {hospitalData.facilities.checklist.map((item) => {
                const Icon = facilityIconMap[item.icon];
                return (
                  <motion.li
                    key={item.id}
                    variants={revealUpVariants}
                    className="flex items-start gap-4 p-4 sm:p-5"
                  >
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#CCFBF1] bg-[#F0FDFA] text-[#0D7A7A]">
                      <Icon className="h-5 w-5" strokeWidth={1.7} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-heading text-[17px] font-semibold text-[#0F2A44]">
                          {item.title}
                        </h3>
                        <Check
                          className="h-4 w-4 shrink-0 text-[#0D7A7A]"
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

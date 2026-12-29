import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Navigation, PhoneCall } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { revealUpVariants, VIEWPORT_CONFIG } from '../utils/clinicalMotion';
import { HospitalLogo } from './HospitalLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function LocationFooter() {
  return (
    <>
      {/* Location & Directions Section */}
      <section id="contact" className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            variants={revealUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-stretch"
          >
            {/* Address Details */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#0D7A7A]">
                  Location &amp; Directions
                </p>
                <h2 className="mt-2 font-heading text-[26px] sm:text-[32px] font-semibold leading-[1.2] text-[#0F2A44]">
                  Visit {hospitalData.name}
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-[#475569]">
                  Conveniently situated on Barsat Road in Panipat with step-free patient entry and dedicated ambulance drop-off.
                </p>

                <dl className="mt-7 space-y-5 text-[15px]">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7A7A]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="font-semibold text-[#0F2A44]">Postal Address</dt>
                      <dd className="mt-0.5 text-[#334155] leading-relaxed">
                        {hospitalData.address.street}
                        <br />
                        {hospitalData.address.landmark}
                        <br />
                        {hospitalData.address.cityStatePin}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7A7A]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="font-semibold text-[#0F2A44]">OPD Hours</dt>
                      <dd className="mt-0.5 text-[#334155] leading-relaxed">
                        {hospitalData.opdSchedule.weekday.label}:{' '}
                        {hospitalData.opdSchedule.weekday.hoursText}
                        <br />
                        {hospitalData.opdSchedule.sunday.label}:{' '}
                        {hospitalData.opdSchedule.sunday.hoursText}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <PhoneCall
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7A7A]"
                      strokeWidth={1.75}
                    />
                    <div>
                      <dt className="font-semibold text-[#0F2A44]">Reception &amp; Emergency</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`tel:${hospitalData.emergencyPhoneTel}`}
                          className="font-semibold text-[#0F2A44] hover:text-[#0D7A7A] transition-colors"
                        >
                          {hospitalData.emergencyPhoneDisplay}
                        </a>
                        <span className="ml-2 inline-flex items-center rounded bg-[#B91C1C] px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                          24x7
                        </span>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                <a
                  href={hospitalData.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F2A44] px-5 py-3 text-[15px] font-semibold text-white hover:bg-[#0D7A7A] transition-colors"
                >
                  <Navigation className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  <span>Get Directions on Google Maps</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-[#EEF2F6] min-h-[340px] sm:min-h-[420px]">
              <iframe
                title={`${hospitalData.name}, ${hospitalData.address.shortLine} map`}
                src={hospitalData.maps.embedUrl}
                className="h-full w-full min-h-[340px] sm:min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Formal Deep Medical Navy Footer */}
      <footer className="bg-[#0F2A44] text-white pb-24 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-14 pb-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-3">
              <HospitalLogo variant="dark" />
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#CBD5E1]">
                {hospitalData.tagline} on {hospitalData.address.shortLine}. Focused on clear diagnoses, hygienic recovery wards, and reliable family communication.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-[14px] font-semibold uppercase tracking-[0.1em] text-[#5EEAD4]">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {hospitalData.navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className="text-[#E2E8F0] hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#book-appointment"
                    className="text-[#E2E8F0] hover:text-white transition-colors"
                  >
                    Book Appointment
                  </a>
                </li>
              </ul>
            </div>

            {/* Timings */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-[14px] font-semibold uppercase tracking-[0.1em] text-[#5EEAD4]">
                Timings
              </h3>
              <div className="mt-4 space-y-2.5 text-[15px] text-[#E2E8F0]">
                <div>
                  <p className="font-semibold text-white">
                    {hospitalData.opdSchedule.weekday.label}
                  </p>
                  <p className="text-[#CBD5E1]">{hospitalData.opdSchedule.weekday.hoursText}</p>
                </div>
                <div>
                  <p className="font-semibold text-white">
                    {hospitalData.opdSchedule.sunday.label}
                  </p>
                  <p className="text-[#CBD5E1]">{hospitalData.opdSchedule.sunday.hoursText}</p>
                </div>
                <p className="pt-1 text-[13px] font-medium text-[#FCA5A5]">
                  24x7 Emergency Open
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="lg:col-span-4">
              <h3 className="font-heading text-[14px] font-semibold uppercase tracking-[0.1em] text-[#5EEAD4]">
                Contact &amp; Emergency
              </h3>
              <div className="mt-4 space-y-3 text-[15px]">
                <a
                  href={`tel:${hospitalData.emergencyPhoneTel}`}
                  className="flex items-center gap-2.5 text-white hover:text-[#FECACA] transition-colors"
                >
                  <span className="inline-flex items-center rounded bg-[#B91C1C] px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                    24x7
                  </span>
                  <span className="font-semibold">{hospitalData.emergencyPhoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${hospitalData.email}`}
                  className="flex items-center gap-2 text-[14px] text-[#CBD5E1] hover:text-white transition-colors lg:whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#5EEAD4]" strokeWidth={1.75} />
                  <span>{hospitalData.email}</span>
                </a>
                <p className="text-[14px] leading-relaxed text-[#CBD5E1]">
                  {hospitalData.address.fullFormatted}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#1E3A5F] pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#CBD5E1]">
            <p>
              &copy; {CURRENT_YEAR} {hospitalData.copyrightOwner}. All rights reserved.
            </p>
            <p>
              Clinical information provided for general awareness. For medical emergencies, call{' '}
              <a
                href={`tel:${hospitalData.emergencyPhoneTel}`}
                className="font-semibold text-white underline underline-offset-2"
              >
                {hospitalData.emergencyPhoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

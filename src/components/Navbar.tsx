import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, PhoneCall, X } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { CLINICAL_EASE } from '../utils/clinicalMotion';
import { HospitalLogo } from './HospitalLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface NavbarProps {
  activeSection: string;
  onOpenBooking: () => void;
}

export function Navbar({ activeSection, onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white border-b transition-shadow duration-200 ${
        scrolled
          ? 'border-[#CBD5E1] shadow-[0_4px_16px_-10px_rgba(15,42,68,0.18)]'
          : 'border-[#E2E8F0]'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D7A7A] rounded-md"
          aria-label={`${hospitalData.name}, Home`}
        >
          <HospitalLogo />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {hospitalData.navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-3 py-2 text-[15px] font-medium transition-colors whitespace-nowrap rounded-md ${
                  isActive
                    ? 'text-[#0F2A44]'
                    : 'text-[#475569] hover:text-[#0F2A44]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-[#0D7A7A] rounded-full"
                    transition={{ duration: 0.3, ease: CLINICAL_EASE }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0D7A7A] px-4 py-2.5 text-[15px] font-semibold text-white hover:bg-[#0A6363] active:bg-[#085252] transition-colors whitespace-nowrap cursor-pointer"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            <span>Book on WhatsApp</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href={`tel:${hospitalData.emergencyPhoneTel}`}
            aria-label={`Emergency Helpline ${hospitalData.emergencyPhoneDisplay}`}
            className="inline-flex items-center gap-1 rounded-md border border-[#FECACA] bg-[#FEF2F2] px-2.5 py-2 text-[12px] font-semibold text-[#B91C1C]"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
            <span>24x7</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#0F2A44] hover:bg-[#F8FAFC] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: CLINICAL_EASE }}
            className="md:hidden overflow-hidden border-t border-[#E2E8F0] bg-white"
          >
            <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
              {hospitalData.navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleLinkClick}
                    className={`flex items-center justify-between rounded-lg px-3 py-3 text-[16px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F0FDFA] text-[#0D7A7A]'
                        : 'text-[#1E293B] hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#0D7A7A]" />}
                  </a>
                );
              })}

              <div className="pt-3 mt-3 border-t border-[#E2E8F0] space-y-3">
                <p className="px-3 text-[13px] text-[#475569]">
                  {hospitalData.address.shortLine}
                  <br />
                  {hospitalData.opdSummaryLine}
                </p>
                <div className="px-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenBooking();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D7A7A] px-4 py-3 text-[16px] font-semibold text-white hover:bg-[#0A6363] cursor-pointer"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Book Appointment on WhatsApp</span>
                  </button>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

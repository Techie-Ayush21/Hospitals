import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { getDepartmentById, hospitalData, isValidHospital } from './data/hospitalData';
import type { Doctor } from './data/hospitalData';
import { NotFoundPage } from './components/NotFoundPage';
import { BookingModal } from './components/BookingModal';
import { BookingSection } from './components/BookingSection';
import { DoctorsSection } from './components/DoctorsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { InsuranceStrip } from './components/InsuranceStrip';
import { LocationFooter } from './components/LocationFooter';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Navbar } from './components/Navbar';
import { QuickActionStrip } from './components/QuickActionStrip';
import { SpecialitiesSection } from './components/SpecialitiesSection';
import { TopUtilityBar } from './components/TopUtilityBar';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('specialities');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [preselectedDepartmentId, setPreselectedDepartmentId] = useState<string>(
    hospitalData.departments[0].id
  );
  const [preselectedDoctorId, setPreselectedDoctorId] = useState<string>('any');
  const [selectionNonce, setSelectionNonce] = useState<number>(0);
  const [highlightNotice, setHighlightNotice] = useState<string | null>(null);

  // Sync browser tab title with the active hospital (?h=... pitch link)
  useEffect(() => {
    if (!isValidHospital) {
      document.title = '404 — Preview Not Found';
      return;
    }
    document.title = `${hospitalData.name} | ${hospitalData.tagline}, ${hospitalData.brandSubtext}`;
  }, []);

  // Track visible section to drive active indicator in sticky header
  useEffect(() => {
    const ids = hospitalData.navLinks.map((link) => link.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToBookingForm = useCallback(() => {
    const el = document.getElementById('book-appointment');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectDepartment = useCallback(
    (departmentId: string) => {
      const dept = getDepartmentById(departmentId);
      setPreselectedDepartmentId(departmentId);
      setPreselectedDoctorId('any');
      setSelectionNonce((n) => n + 1);
      setHighlightNotice(
        dept ? `Department pre-selected: ${dept.name}` : 'Department pre-selected.'
      );
      scrollToBookingForm();
    },
    [scrollToBookingForm]
  );

  const handleSelectDoctor = useCallback(
    (doctor: Doctor) => {
      setPreselectedDepartmentId(doctor.departmentId);
      setPreselectedDoctorId(doctor.id);
      setSelectionNonce((n) => n + 1);
      setHighlightNotice(
        `Booking pre-selected for ${doctor.name} (${doctor.departmentLabel}).`
      );
      scrollToBookingForm();
    },
    [scrollToBookingForm]
  );

  const handleOpenModal = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  if (!isValidHospital) {
    return <NotFoundPage />;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#1E293B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-[#0F2A44] focus:px-4 focus:py-2 focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <TopUtilityBar />
        <Navbar activeSection={activeSection} onOpenBooking={handleOpenModal} />

        <main id="main-content">
          <HeroSection onOpenBooking={handleOpenModal} />
          <QuickActionStrip onScrollToBooking={scrollToBookingForm} />
          <SpecialitiesSection onSelectDepartment={handleSelectDepartment} />
          <DoctorsSection onSelectDoctor={handleSelectDoctor} />
          <InsuranceStrip />
          <FacilitiesSection />
          <BookingSection
            preselectedDepartmentId={preselectedDepartmentId}
            preselectedDoctorId={preselectedDoctorId}
            selectionNonce={selectionNonce}
            highlightNotice={highlightNotice}
          />
          <FaqSection />
        </main>

        <LocationFooter />
        <MobileStickyBar onOpenBooking={handleOpenModal} />

        <BookingModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          preselectedDepartmentId={preselectedDepartmentId}
          preselectedDoctorId={preselectedDoctorId}
          selectionNonce={selectionNonce}
        />
      </div>
    </MotionConfig>
  );
}

export default App;

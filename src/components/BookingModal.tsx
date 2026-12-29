import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { CLINICAL_EASE } from '../utils/clinicalMotion';
import { AppointmentForm } from './AppointmentForm';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedDepartmentId?: string;
  preselectedDoctorId?: string;
  selectionNonce?: number;
}

export function BookingModal({
  isOpen,
  onClose,
  preselectedDepartmentId,
  preselectedDoctorId,
  selectionNonce,
}: BookingModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button safely when modal opens
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="radio"].sr-only), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: CLINICAL_EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F2A44]/55"
            aria-hidden="true"
          />

          {/* Modal Panel */}
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: CLINICAL_EASE }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[12px] border border-[#CBD5E1] bg-white shadow-[0_24px_60px_-16px_rgba(15,42,68,0.35)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 sm:px-6">
              <div>
                <h2
                  id="booking-modal-title"
                  className="font-heading text-[20px] font-semibold text-[#0F2A44]"
                >
                  Book OPD Appointment on WhatsApp
                </h2>
                <p className="mt-0.5 text-[14px] text-[#475569]">
                  {hospitalData.name} • {hospitalData.address.shortLine}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#CBD5E1] bg-white text-[#0F2A44] hover:bg-[#F1F5F9] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              <AppointmentForm
                idPrefix="modal-booking"
                preselectedDepartmentId={preselectedDepartmentId}
                preselectedDoctorId={preselectedDoctorId}
                selectionNonce={selectionNonce}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

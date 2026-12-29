import { PhoneCall } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export function MobileStickyBar({ onOpenBooking }: MobileStickyBarProps) {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 border-t border-[#CBD5E1] bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_-8px_rgba(15,42,68,0.16)] md:hidden"
      role="region"
      aria-label="Quick mobile contact and booking actions"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`tel:${hospitalData.receptionPhoneTel}`}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#0F2A44] bg-white px-3 py-2 text-[14px] font-semibold text-[#0F2A44] active:bg-[#F1F5F9]"
        >
          <PhoneCall className="h-4 w-4 shrink-0" strokeWidth={1.85} />
          <span>Call Reception</span>
        </a>

        <button
          type="button"
          onClick={onOpenBooking}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0D7A7A] px-3 py-2 text-[14px] font-semibold text-white active:bg-[#0A6363] cursor-pointer"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          <span>WhatsApp Booking</span>
        </button>
      </div>
    </div>
  );
}

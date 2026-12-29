import { Clock, MapPin, Navigation, PhoneCall } from 'lucide-react';
import { hospitalData } from '../data/hospitalData';

export function TopUtilityBar() {
  return (
    <div
      className="hidden lg:block bg-[#0F2A44] text-white border-b border-[#173B5E]"
      role="region"
      aria-label="Hospital address, hours, and emergency helpline"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2.5 text-[13px] leading-snug">
        <div className="flex items-center gap-5 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[#E2E8F0] whitespace-nowrap">
            <MapPin className="h-3.5 w-3.5 text-[#5EEAD4] shrink-0" strokeWidth={1.75} />
            <span>{hospitalData.address.shortLine}</span>
          </span>
          <span className="h-3.5 w-px bg-[#2B537B]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1.5 text-[#E2E8F0] whitespace-nowrap">
            <Clock className="h-3.5 w-3.5 text-[#5EEAD4] shrink-0" strokeWidth={1.75} />
            <span>{hospitalData.opdSummaryLine}</span>
          </span>
        </div>

        <div className="flex items-center gap-5 shrink-0">
          <a
            href={`tel:${hospitalData.emergencyPhoneTel}`}
            className="inline-flex items-center gap-2 text-white hover:text-[#FECACA] transition-colors whitespace-nowrap"
            aria-label={`Call 24x7 Emergency Helpline at ${hospitalData.emergencyPhoneDisplay}`}
          >
            <span className="inline-flex items-center rounded bg-[#B91C1C] px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
              24x7 Emergency
            </span>
            <PhoneCall className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            <span className="font-semibold tracking-tight">
              {hospitalData.emergencyPhoneDisplay}
            </span>
          </a>
          <span className="h-3.5 w-px bg-[#2B537B]" aria-hidden="true" />
          <a
            href={hospitalData.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#E2E8F0] hover:text-white transition-colors whitespace-nowrap"
          >
            <Navigation className="h-3.5 w-3.5 text-[#5EEAD4] shrink-0" strokeWidth={1.75} />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
}

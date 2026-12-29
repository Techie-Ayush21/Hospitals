import { hospitalData } from '../data/hospitalData';

interface HospitalLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function HospitalLogo({ variant = 'light', compact = false }: HospitalLogoProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="38"
          height="38"
          rx="8"
          fill={isDark ? '#173B5E' : '#0F2A44'}
          stroke={isDark ? '#2B537B' : '#0F2A44'}
          strokeWidth="1"
        />
        {/* Clean balanced medical cross */}
        <rect x="16" y="8.5" width="6" height="21" rx="1.5" fill="#FFFFFF" />
        <rect x="8.5" y="16" width="21" height="6" rx="1.5" fill={isDark ? '#2DD4BF' : '#0D7A7A'} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-[15px] sm:text-[16px] font-bold tracking-[0.06em] whitespace-nowrap ${
            isDark ? 'text-white' : 'text-[#0F2A44]'
          }`}
        >
          {hospitalData.brandWordmark}
        </span>
        <span
          className={`mt-1 text-[11px] font-medium tracking-[0.12em] uppercase ${
            isDark ? 'text-[#CBD5E1]' : 'text-[#475569]'
          }`}
        >
          {hospitalData.brandSubtext}
        </span>
      </span>
    </span>
  );
}

import { hospitalData } from '../data/hospitalData';

export interface LiveOpdStatus {
  isOpen: boolean;
  headline: string;
  subline: string;
  todayHours: string;
}

/**
 * Returns live OPD status evaluated in Asia/Kolkata (IST),
 * suitable for patients visiting from Panipat and nearby Haryana districts.
 */
export function getLiveOpdStatus(now: Date = new Date()): LiveOpdStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
    const hour = rawHour === 24 ? 0 : rawHour;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const minutesNow = hour * 60 + minute;

    const isSunday = weekday === 'Sun';
    const window = isSunday
      ? hospitalData.opdSchedule.sunday
      : hospitalData.opdSchedule.weekday;

    const isOpen =
      minutesNow >= window.openMinutes && minutesNow < window.closeMinutes;

    return {
      isOpen,
      headline: isOpen
        ? `OPD Open Today: ${window.hoursText}`
        : `Today's OPD: ${window.hoursText}`,
      subline: isOpen
        ? isSunday
          ? 'Sunday morning OPD session is active'
          : 'Walk-in & WhatsApp appointments accepted'
        : '24x7 Emergency Desk remains open',
      todayHours: window.hoursText,
    };
  } catch {
    return {
      isOpen: true,
      headline: `OPD Open Today: ${hospitalData.opdSchedule.weekday.hoursText}`,
      subline: 'Walk-in & WhatsApp appointments accepted',
      todayHours: hospitalData.opdSchedule.weekday.hoursText,
    };
  }
}

/** Returns YYYY-MM-DD in Asia/Kolkata so past dates are properly disabled for Indian patients */
export function getTodayIsoIST(): string {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    return formatter.format(new Date());
  } catch {
    return new Date().toISOString().split('T')[0];
  }
}

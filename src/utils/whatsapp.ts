import { hospitalData } from '../data/hospitalData';

export interface AppointmentPayload {
  patientName: string;
  age: string;
  phone: string;
  departmentName: string;
  doctorName: string;
  preferredDate: string; // YYYY-MM-DD
  slot: string;
  notes?: string;
}

/** Format YYYY-MM-DD safely without timezone shifting */
export function formatAppointmentDate(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return isoDate;
  }
  const [year, month, day] = isoDate.split('-').map(Number);
  const dateObj = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dateObj);
}

/** Normalise Indian mobile number to 10 digits if possible */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function buildWhatsAppMessage(payload: AppointmentPayload): string {
  const formattedDate = formatAppointmentDate(payload.preferredDate);
  const trimmedNotes = payload.notes?.trim() || 'None';
  const cleanPhone = normalizeIndianPhone(payload.phone);

  return [
    `Hello ${hospitalData.name} Reception,`,
    'I would like to book an OPD appointment.',
    '',
    `*Patient Name:* ${payload.patientName.trim()} (Age: ${payload.age.trim()})`,
    `*Phone:* +91 ${cleanPhone}`,
    `*Department:* ${payload.departmentName}`,
    `*Doctor:* ${payload.doctorName}`,
    `*Preferred Date:* ${formattedDate}`,
    `*Time Slot:* ${payload.slot}`,
    `*Notes:* ${trimmedNotes}`,
    '',
    'Please confirm availability.',
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${hospitalData.whatsappNumber}?text=${encoded}`;
}

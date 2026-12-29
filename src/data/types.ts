export type DepartmentIconKey =
  | 'bone'
  | 'brain'
  | 'baby'
  | 'stethoscope'
  | 'ambulance'
  | 'microscope';

export type FacilityIconKey =
  | 'pill'
  | 'scan'
  | 'bed'
  | 'accessibility'
  | 'parking'
  | 'shield-check';

export interface Department {
  id: string;
  name: string;
  shortName: string;
  description: string;
  highlights: string[];
  icon: DepartmentIconKey;
}

export interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  designation: string;
  departmentId: string;
  departmentLabel: string;
  experience: string;
  focusArea: string;
  opdTimings: string;
  photoJpg: string;
  photoAlt: string;
  initials: string;
  /** Set to false once verified against hospital roster */
  isPlaceholder?: boolean;
}

export interface InsurancePartner {
  id: string;
  name: string;
  category: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  icon: FacilityIconKey;
}

export interface FacilityPhoto {
  id: string;
  srcJpg: string;
  alt: string;
  caption: string;
  layout: 'wide' | 'square';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OpdWindow {
  label: string;
  hoursText: string;
  /** 24-hour clock minutes since midnight for live status check (IST) */
  openMinutes: number;
  closeMinutes: number;
}

export interface HospitalConfig {
  name: string;
  brandWordmark: string;
  brandSubtext: string;
  tagline: string;
  establishedNote: string;
  copyrightOwner: string;

  whatsappNumber: string;
  emergencyPhoneDisplay: string;
  emergencyPhoneTel: string;
  receptionPhoneDisplay: string;
  receptionPhoneTel: string;
  email: string;

  address: {
    shortLine: string;
    street: string;
    landmark: string;
    cityStatePin: string;
    fullFormatted: string;
  };
  maps: {
    directionsUrl: string;
    embedUrl: string;
  };

  opdSummaryLine: string;
  opdSchedule: {
    weekday: OpdWindow;
    sunday: OpdWindow;
    emergencyNote: string;
  };

  navLinks: { label: string; href: string; id: string }[];

  hero: {
    trustBadge: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { label: string; detail: string }[];
    imageJpg: string;
    imageAlt: string;
  };

  departments: Department[];
  doctors: Doctor[];

  insurance: {
    heading: string;
    subtext: string;
    deskNote: string;
    partners: InsurancePartner[];
  };

  facilities: {
    heading: string;
    subtext: string;
    checklist: FacilityItem[];
    photos: FacilityPhoto[];
  };

  bookingSlots: readonly string[];
  bookingSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: FaqItem[];
}

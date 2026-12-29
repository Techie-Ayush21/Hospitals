/**
 * Centralized configuration for Panchal Hospital, Panipat.
 *
 * Pre-pitch quick edit guide:
 * 1. Replace `whatsappNumber`, `receptionPhone`, and `emergencyPhone` with verified hospital numbers.
 * 2. Update doctor profiles marked `isPlaceholder: true` with real names, qualifications, timings, and photos.
 * 3. Confirm Google Maps embed URL, address plot/landmark, and empanelled insurers with hospital management.
 */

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

export const hospitalData = {
  // --- Identity & Branding ---
  name: 'Panchal Hospital',
  brandWordmark: 'PANCHAL HOSPITAL',
  brandSubtext: 'Panipat',
  tagline: 'Multispecialty & Orthopaedic Care',
  establishedNote: 'Barsat Road, Panipat, Haryana',
  copyrightOwner: 'Panchal Hospital, Panipat',

  // --- Contact Numbers (UPDATE BEFORE PITCH) ---
  /** Digits only with country code, no + or spaces (used in https://wa.me/...) */
  whatsappNumber: '919800000000',
  /** Shown across utility bar, booking card, and footer */
  emergencyPhoneDisplay: '+91 98XXX XXXXX',
  /** Used in tel: links for urgent emergency calls */
  emergencyPhoneTel: '+919800000000',
  /** Reception phone display and tel: link */
  receptionPhoneDisplay: '+91 98XXX XXXXX',
  receptionPhoneTel: '+919800000000',
  email: 'reception@panchalhospitalpanipat.in',

  // --- Location & Google Maps (UPDATE LANDMARK IF NEEDED) ---
  address: {
    shortLine: 'Barsat Road, Panipat, Haryana',
    street: '777/5, Barsat Road',
    landmark: 'Opposite Malik Grand Plaza',
    cityStatePin: 'Panipat, Haryana 132103',
    fullFormatted: '777/5, Opposite Malik Grand Plaza, Barsat Road, Panipat, Haryana 132103',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Panchal+Hospital+Barsat+Road+Panipat+Haryana+132103',
    embedUrl:
      'https://maps.google.com/maps?q=Panchal%20Hospital%20Barsat%20Road%20Panipat%20Haryana%20132103&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  // --- OPD & Emergency Schedule ---
  opdSummaryLine: 'Mon–Sat: 8:00 AM – 8:00 PM | Sun: 9:00 AM – 1:00 PM',
  opdSchedule: {
    weekday: {
      label: 'Mon – Sat',
      hoursText: '8:00 AM – 8:00 PM',
      openMinutes: 8 * 60,
      closeMinutes: 20 * 60,
    } satisfies OpdWindow,
    sunday: {
      label: 'Sunday',
      hoursText: '9:00 AM – 1:00 PM',
      openMinutes: 9 * 60,
      closeMinutes: 13 * 60,
    } satisfies OpdWindow,
    emergencyNote: '24x7 Emergency & Trauma Support',
  },

  // --- Navigation Links ---
  navLinks: [
    { label: 'Specialities', href: '#specialities', id: 'specialities' },
    { label: 'Doctors', href: '#doctors', id: 'doctors' },
    { label: 'Facilities', href: '#facilities', id: 'facilities' },
    { label: 'Insurance', href: '#insurance', id: 'insurance' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  // --- Hero Content ---
  hero: {
    trustBadge: 'Trusted Multispecialty Care in Panipat',
    headline: 'Compassionate Specialist Care on Barsat Road, Panipat',
    subtext:
      'Experienced consultation and inpatient treatment in Orthopaedics, Neurosurgery, Paediatrics, and Trauma care — structured for clear diagnoses and attentive family support.',
    primaryCta: 'Book Appointment via WhatsApp',
    secondaryCta: 'Call Reception',
    metrics: [
      { label: 'Experienced Specialists', detail: 'Senior OPD consultants' },
      { label: 'Cashless TPA Available', detail: 'Dedicated claims desk' },
      { label: 'Modern Diagnostic Support', detail: 'In-house X-ray & lab' },
    ],
    imageJpg: '/images/hero-consultation.jpg',
    imageAlt:
      'Senior doctor consulting calmly with a patient and family inside a clean consultation room at Panchal Hospital',
  },

  // --- Medical Specialities / Departments (3x2 Grid) ---
  departments: [
    {
      id: 'orthopaedics',
      name: 'Orthopaedics & Joint Care',
      shortName: 'Orthopaedics',
      description:
        'Evaluation and treatment for fractures, knee and hip pain, arthritis, spine conditions, and sports injuries with surgical and non-surgical care.',
      highlights: ['Fracture management', 'Joint replacement consults'],
      icon: 'bone',
    },
    {
      id: 'neurosurgery',
      name: 'Neurosurgery',
      shortName: 'Neurosurgery',
      description:
        'Specialist assessment for head injuries, slipped disc, sciatica, nerve compression, and chronic neck or lower-back neurological complaints.',
      highlights: ['Spine & disc care', 'Head trauma evaluation'],
      icon: 'brain',
    },
    {
      id: 'paediatrics',
      name: 'Paediatrics',
      shortName: 'Paediatrics',
      description:
        'Routine child health checks, fever and infection management, growth monitoring, and age-appropriate immunisation schedules for infants and children.',
      highlights: ['Newborn & child OPD', 'Vaccination guidance'],
      icon: 'baby',
    },
    {
      id: 'general-medicine',
      name: 'General Medicine',
      shortName: 'General Medicine',
      description:
        'Primary adult consultation for fever, respiratory illness, diabetes, blood pressure, thyroid conditions, and ongoing chronic disease follow-ups.',
      highlights: ['Hypertension & diabetes', 'Acute illness care'],
      icon: 'stethoscope',
    },
    {
      id: 'trauma-emergency',
      name: 'Trauma & Emergency',
      shortName: 'Trauma & Emergency',
      description:
        'Immediate stabilisation and round-the-clock triage for road accidents, acute injuries, bleeding control, and urgent medical admissions.',
      highlights: ['24x7 emergency desk', 'Rapid injury triage'],
      icon: 'ambulance',
    },
    {
      id: 'diagnostics-lab',
      name: 'Diagnostics & Lab',
      shortName: 'Diagnostics & Lab',
      description:
        'On-site digital X-ray and clinical pathology testing so doctors receive timely reports during the same visit whenever possible.',
      highlights: ['Digital X-ray unit', 'Blood & urine pathology'],
      icon: 'microscope',
    },
  ] satisfies Department[],

  // --- Doctors Roster (3-Column Grid) ---
  // Note: Dr. Ashwani Panchal is the lead specialist.
  // Replace placeholder doctors below with verified consultant names, degrees, timings, and studio photos before going live.
  doctors: [
    {
      id: 'dr-ashwani-panchal',
      name: 'Dr. Ashwani Panchal',
      qualifications: 'MBBS, MS (Orthopaedics)',
      designation: 'Lead Orthopaedic & Joint Care Specialist',
      departmentId: 'orthopaedics',
      departmentLabel: 'Orthopaedics',
      experience: 'Senior Consultant • Bone, Joint & Trauma Surgery',
      focusArea: 'Fracture fixation, knee & hip arthritis, sports injuries, and post-trauma rehabilitation.',
      opdTimings: 'Mon – Sat: 9:00 AM – 2:00 PM & 5:00 PM – 8:00 PM',
      photoJpg: '/images/doctor-ashwani-panchal.jpg',
      photoAlt: 'Portrait of Dr. Ashwani Panchal, Orthopaedic Specialist',
      initials: 'AP',
      isPlaceholder: false,
    },
    {
      id: 'dr-arvind-malik',
      name: 'Dr. Arvind Malik',
      qualifications: 'MBBS, MS, MCh (Neurosurgery)',
      designation: 'Consultant Neurosurgeon',
      departmentId: 'neurosurgery',
      departmentLabel: 'Neurosurgery',
      experience: 'Visiting Specialist • Brain & Spine Care',
      focusArea: 'Spine disorders, disc prolapse, nerve decompression, and head injury management.',
      opdTimings: 'Mon, Wed & Fri: 10:00 AM – 1:30 PM (Prior slot advised)',
      photoJpg: '/images/doctor-neurosurgery.jpg',
      photoAlt: 'Portrait of Consultant Neurosurgeon',
      initials: 'AM',
      isPlaceholder: true, // REPLACE: Editable specialist placeholder
    },
    {
      id: 'dr-kavita-sharma',
      name: 'Dr. Kavita Sharma',
      qualifications: 'MBBS, MD (Paediatrics)',
      designation: 'Consultant Paediatrician',
      departmentId: 'paediatrics',
      departmentLabel: 'Paediatrics',
      experience: 'Child Health Consultant • Infants & Adolescents',
      focusArea: 'Childhood infections, seasonal fever care, nutrition counselling, and immunisation.',
      opdTimings: 'Mon – Sat: 9:30 AM – 1:30 PM | Sun: 9:30 AM – 12:30 PM',
      photoJpg: '/images/doctor-paediatrics.jpg',
      photoAlt: 'Portrait of Consultant Paediatrician',
      initials: 'KS',
      isPlaceholder: true, // REPLACE: Editable specialist placeholder
    },
  ] satisfies Doctor[],

  // --- Cashless Insurance & TPA Partners ---
  insurance: {
    heading: 'Cashless Insurance & TPA Empanelment',
    subtext:
      'We assist insured patients and families with pre-authorisation paperwork and claim coordination for planned admissions and emergency hospitalisation.',
    deskNote: 'Dedicated insurance desk available at reception for cashless claim assistance.',
    partners: [
      { id: 'iffco-tokio', name: 'IFFCO Tokio', category: 'General Insurance' },
      { id: 'cholamandalam', name: 'Cholamandalam MS', category: 'General Insurance' },
      { id: 'niva-bupa', name: 'Niva Bupa', category: 'Health Insurance' },
      { id: 'star-health', name: 'Star Health', category: 'Health Insurance' },
      { id: 'major-tpas', name: 'Major TPAs', category: 'Third-Party Administrators' },
    ] satisfies InsurancePartner[],
  },

  // --- Facilities & Patient Care ---
  facilities: {
    heading: 'Clean Infrastructure Built for Patient Comfort',
    subtext:
      'Every floor at Panchal Hospital is organised for straightforward movement — from ground-floor triage and diagnostics to quiet inpatient recovery rooms.',
    checklist: [
      {
        id: 'pharmacy',
        title: '24x7 Pharmacy',
        description: 'Essential prescription medicines and surgical supplies available inside the premises at all hours.',
        icon: 'pill',
      },
      {
        id: 'diagnostics',
        title: 'Digital X-Ray & Pathology',
        description: 'Low-radiation digital imaging and routine blood, biochemistry, and urine investigations under one roof.',
        icon: 'scan',
      },
      {
        id: 'wards',
        title: 'Clean Private & General Wards',
        description: 'Well-ventilated recovery rooms and general wards maintained with daily clinical sanitation schedules.',
        icon: 'bed',
      },
      {
        id: 'wheelchair',
        title: 'Wheelchair Accessibility',
        description: 'Step-free entrance ramp, wide corridors, and attendant-assisted wheelchairs from arrival to OPD.',
        icon: 'accessibility',
      },
      {
        id: 'parking',
        title: 'Dedicated Parking',
        description: 'On-site drop-off bay for ambulances and senior patients, plus visitor parking off Barsat Road.',
        icon: 'parking',
      },
      {
        id: 'desk',
        title: 'Insurance & Admission Desk',
        description: 'Single-counter guidance for inpatient admissions, estimates, discharge summaries, and TPA paperwork.',
        icon: 'shield-check',
      },
    ] satisfies FacilityItem[],
    photos: [
      {
        id: 'reception',
        srcJpg: '/images/facility-reception.jpg',
        alt: 'Bright modern reception lobby and patient waiting lounge',
        caption: 'Reception Lobby & Patient Waiting Lounge',
        layout: 'wide',
      },
      {
        id: 'diagnostics-room',
        srcJpg: '/images/facility-diagnostics.jpg',
        alt: 'Digital X-ray and diagnostic imaging room',
        caption: 'Digital X-Ray & Imaging Suite',
        layout: 'square',
      },
      {
        id: 'private-ward',
        srcJpg: '/images/facility-ward.jpg',
        alt: 'Clean private inpatient recovery room with daylight',
        caption: 'Private Patient Recovery Room',
        layout: 'square',
      },
    ] satisfies FacilityPhoto[],
  },

  // --- Booking Form Time Slots ---
  bookingSlots: [
    'Morning: 9 AM – 1 PM',
    'Afternoon: 1 PM – 4 PM',
    'Evening: 4 PM – 8 PM',
  ] as const,

  bookingSteps: [
    {
      step: '1',
      title: 'Fill your details',
      description: 'Enter patient name, mobile number, preferred department, doctor, and date.',
    },
    {
      step: '2',
      title: 'Send pre-filled WhatsApp message',
      description: 'WhatsApp opens with your structured request ready to tap and send. No account needed.',
    },
    {
      step: '3',
      title: 'Get slot confirmation from reception',
      description: 'Our front desk replies with your confirmed consultation time and any reports to bring.',
    },
  ],

  // --- Frequently Asked Questions ---
  faqs: [
    {
      id: 'faq-booking',
      question: 'Do I need to pay online when booking through WhatsApp?',
      answer:
        'No online payment is required. Sending a WhatsApp request reserves your preferred enquiry window; reception confirms your exact slot and consultation fee is paid directly at the hospital counter.',
    },
    {
      id: 'faq-sunday',
      question: 'Is the hospital open on Sundays and for night emergencies?',
      answer:
        'Routine Sunday OPD runs from 9:00 AM to 1:00 PM. For accidents, fractures, or urgent medical needs, our emergency desk and pharmacy remain accessible 24x7. Please call the emergency helpline before arrival if urgent assistance is needed.',
    },
    {
      id: 'faq-insurance',
      question: 'How do I check if my cashless health insurance policy is accepted?',
      answer:
        'Please bring your health insurance e-card, photo ID, and previous prescriptions or diagnostic reports to the reception insurance desk. Our team verifies policy coverage and submits cashless pre-authorisation directly to your insurer or TPA.',
    },
    {
      id: 'faq-documents',
      question: 'What should I carry for my first specialist consultation?',
      answer:
        'Please carry any recent X-rays, MRI/CT scans, blood test reports, current medication strips or list, and a valid photo ID. For children, bring their immunisation record if available.',
    },
    {
      id: 'faq-parking',
      question: 'Is wheelchair assistance and parking available for senior citizens?',
      answer:
        'Yes. Vehicles can stop directly at the ground-floor drop-off entrance for elderly or injured patients, where wheelchair assistance is provided. Dedicated visitor parking is available near the hospital entrance on Barsat Road.',
    },
  ] satisfies FaqItem[],
};

export type TimeSlot = (typeof hospitalData.bookingSlots)[number];

export const ANY_DOCTOR_LABEL = 'First Available Specialist / Duty Doctor';

export function getDepartmentById(id: string): Department | undefined {
  return hospitalData.departments.find((dept) => dept.id === id);
}

export function getDoctorsForDepartment(departmentId: string): Doctor[] {
  if (!departmentId) return hospitalData.doctors;
  return hospitalData.doctors.filter((doc) => doc.departmentId === departmentId);
}

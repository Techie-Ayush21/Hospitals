import type { HospitalConfig } from '../types.js';
import { panchalHospital } from './panchal.js';

export const altairHospital: HospitalConfig = {
  ...panchalHospital,
  name: 'Altair Hospital',
  brandWordmark: 'ALTAIR HOSPITAL',
  brandSubtext: 'Panipat',
  tagline: 'NICU, Kids & Skin Care',
  establishedNote: 'Friends Colony, Assandh Road, Panipat',
  copyrightOwner: 'Altair Hospital, Panipat',

  whatsappNumber: '917082746232',
  emergencyPhoneDisplay: '+91 70827 46232',
  emergencyPhoneTel: '+917082746232',
  receptionPhoneDisplay: '+91 70827 46232',
  receptionPhoneTel: '+917082746232',
  email: 'reception@altairhospitalpanipat.example',

  address: {
    shortLine: 'Friends Colony, Assandh Rd, Panipat',
    street: '5, Friends Colony, Assandh - Panipat Rd',
    landmark: 'near Aneja Petrol Pump, Friends Colony',
    cityStatePin: 'Panipat, Haryana 132103',
    fullFormatted:
      '5, Friends Colony, Assandh - Panipat Rd, near Aneja Petrol Pump, Friends Colony, Panipat, Haryana 132103',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Altair+Hospital+5+Friends+Colony+Assandh+Panipat+Rd+Panipat+Haryana+132103',
    embedUrl:
      'https://maps.google.com/maps?q=Altair%20Hospital%205%20Friends%20Colony%20Assandh%20Panipat%20Rd%20Panipat%20Haryana%20132103&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  opdSummaryLine: 'Open 24 Hours | NICU, Paediatrics & Dermatology',
  opdSchedule: {
    weekday: {
      label: 'Mon – Sat',
      hoursText: 'Open 24 Hours',
      openMinutes: 0,
      closeMinutes: 24 * 60,
    },
    sunday: {
      label: 'Sunday',
      hoursText: 'Open 24 Hours',
      openMinutes: 0,
      closeMinutes: 24 * 60,
    },
    emergencyNote: '24x7 NICU, Paediatric & Emergency Care',
  },

  hero: {
    ...panchalHospital.hero,
    trustBadge: 'Rated 4.8★ (105 Reviews) in Panipat',
    headline: 'Trusted NICU, Kids & Skin Care in Friends Colony, Panipat',
    subtext:
      'Dedicated 24-hour neonatal (NICU), paediatric, and dermatology care for infants, children, and families on Assandh Road, Panipat.',
    imageAlt:
      'Senior doctor consulting calmly with a patient and family inside a clean consultation room at Altair Hospital',
  },

  facilities: {
    ...panchalHospital.facilities,
    subtext:
      'Every floor at Altair Hospital is organised for straightforward movement — from ground-floor triage and NICU support to quiet inpatient recovery rooms.',
  },
};

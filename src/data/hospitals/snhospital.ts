import type { HospitalConfig } from '../types.js';
import { panchalHospital } from './panchal.js';

export const snHospital: HospitalConfig = {
  ...panchalHospital,
  name: 'S N Hospital',
  brandWordmark: 'S N HOSPITAL',
  brandSubtext: 'Panipat',
  tagline: 'Multispecialty & Emergency Care',
  establishedNote: 'Model Town Rd, Friends Colony, Panipat',
  copyrightOwner: 'S N Hospital, Panipat',

  whatsappNumber: '918307933622',
  emergencyPhoneDisplay: '+91 83079 33622',
  emergencyPhoneTel: '+918307933622',
  receptionPhoneDisplay: '+91 83079 33622',
  receptionPhoneTel: '+918307933622',
  email: 'reception@snhospitalpanipat.example',

  address: {
    shortLine: 'Model Town Rd, Friends Colony, Panipat',
    street: '273, Model Town Rd',
    landmark: 'Friends Colony',
    cityStatePin: 'Panipat, Haryana 132103',
    fullFormatted: '273, Model Town Rd, Friends Colony, Panipat, Haryana 132103',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=S+N+Hospital+273+Model+Town+Rd+Friends+Colony+Panipat+Haryana+132103',
    embedUrl:
      'https://maps.google.com/maps?q=S%20N%20Hospital%20273%20Model%20Town%20Rd%20Friends%20Colony%20Panipat%20Haryana%20132103&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  opdSummaryLine: 'Open 24 Hours | Emergency & OPD Care Available',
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
    emergencyNote: '24x7 Emergency & Patient Care Support',
  },

  hero: {
    ...panchalHospital.hero,
    trustBadge: 'Trusted Multispecialty Care in Panipat',
    headline: 'Compassionate Specialist Care in Model Town, Panipat',
    imageAlt:
      'Senior doctor consulting calmly with a patient and family inside a clean consultation room at S N Hospital',
  },

  facilities: {
    ...panchalHospital.facilities,
    subtext:
      'Every floor at S N Hospital is organised for straightforward movement — from ground-floor triage and diagnostics to quiet inpatient recovery rooms.',
  },
};

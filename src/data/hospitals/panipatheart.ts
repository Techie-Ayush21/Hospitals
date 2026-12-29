import type { HospitalConfig } from '../types.js';
import { panchalHospital } from './panchal.js';

export const panipatHeartHospital: HospitalConfig = {
  ...panchalHospital,
  name: 'Panipat Heart Hospital',
  brandWordmark: 'PANIPAT HEART HOSPITAL',
  brandSubtext: 'Panipat',
  tagline: 'Cardiology & Emergency Care',
  establishedNote: 'Assandh Road, Model Town, Panipat',
  copyrightOwner: 'Panipat Heart Hospital, Panipat',

  whatsappNumber: '918930582001',
  emergencyPhoneDisplay: '+91 89305 82001',
  emergencyPhoneTel: '+918930582001',
  receptionPhoneDisplay: '+91 89305 82001',
  receptionPhoneTel: '+918930582001',
  email: 'reception@panipathearthospital.example',

  address: {
    shortLine: 'Assandh Road, Model Town, Panipat',
    street: '32/19, Assandh Rd',
    landmark: 'near Aneja Petrol Pump, Bhatia Colony, Model Town',
    cityStatePin: 'Panipat, Haryana 132103',
    fullFormatted:
      'Panipat Heart Hospital, 32/19, Assandh Rd, near Aneja Petrol Pump, Bhatia Colony, Model Town, Panipat, Haryana 132103',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Panipat+Heart+Hospital+32%2F19+Assandh+Rd+Model+Town+Panipat+Haryana+132103',
    embedUrl:
      'https://maps.google.com/maps?q=Panipat%20Heart%20Hospital%2032%2F19%20Assandh%20Rd%20Model%20Town%20Panipat%20Haryana%20132103&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  opdSummaryLine: 'Open 24 Hours | Emergency & Cardiac Care Available',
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
    emergencyNote: '24x7 Cardiac Emergency & Ambulance Service',
  },

  hero: {
    ...panchalHospital.hero,
    trustBadge: 'Rated 4.9★ (560 Reviews) in Panipat',
    headline: 'Trusted Heart & Emergency Care on Assandh Road, Panipat',
    subtext:
      '24-hour cardiac care, emergency triage, ambulance service, diagnostic imaging, and general health check-ups in Model Town, Panipat.',
    imageAlt:
      'Senior doctor consulting calmly with a patient and family inside a clean consultation room at Panipat Heart Hospital',
  },

  facilities: {
    ...panchalHospital.facilities,
    subtext:
      'Every floor at Panipat Heart Hospital is organised for straightforward movement — from ground-floor triage and diagnostic imaging to quiet inpatient recovery rooms.',
  },
};

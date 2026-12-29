import type { HospitalConfig } from '../types.js';
import { panchalHospital } from './panchal.js';

/**
 * Sample hospital config for testing multi-hospital pitch links:
 * Preview URL: `/?h=citycare`
 *
 * To pitch a new hospital:
 * 1. Copy this file to `src/data/hospitals/<id>.ts`.
 * 2. Update name, contacts, address, maps URL, and doctors.
 * 3. Register it in `src/data/hospitalData.ts`.
 */
export const bougainvilleaHospital: HospitalConfig = {
  ...panchalHospital,
  name: 'Bougainvillea Health Care',
  brandWordmark: 'BOUGAINVILLEA HEALTH CARE',
  brandSubtext: 'Panipat',
  tagline: 'Health Care',
  establishedNote: 'Narain Singh Park',
  copyrightOwner: 'Bougainvillea Health Care, Panipat',

  email: 'reception@bougainvilleahealth.example',

  address: {
    shortLine: 'Narain Singh Park, Panipat, Haryana',
    street: '7A, Narain Singh Park',
    landmark: 'Assandh Road, Model Town',
    cityStatePin: 'Panipat, Haryana 132103',
    fullFormatted: 'Narain Singh Park, 7A, Assandh Road, Model Town, Panipat, Haryana 132103',
  },
  maps: {
    directionsUrl:
      'https://maps.app.goo.gl/bn9MBmjSCKWtXw1ZA',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3476.1671178383003!2d76.96044959999999!3d29.3946669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ddb871e5187a9%3A0x47f5541c07f7406d!2sBougainvillea%20Health%20Care%20%7C%20Dr.%20Varun%20Arya%20%7C%20Internal%20Medicine%20Consultant%20%7C%20Dr.%20Sumati%20Saini%20%7C%20Panipat!5e0!3m2!1sen!2sin!4v1798549040401!5m2!1sen!2sin',
  },

  hero: {
    ...panchalHospital.hero,
    trustBadge: 'Trusted Health Care in Panipat',
    headline: 'Compassionate Health Care in Panipat',
    imageAlt:
      'Senior doctor consulting calmly with a patient and family inside a clean consultation room at Bougainvillea Health Care',
  },

  facilities: {
    ...panchalHospital.facilities,
    subtext:
      'Every floor at Bougainvillea Health Care is organised for straightforward movement — from ground-floor triage and diagnostics to quiet inpatient recovery rooms.',
  },
};

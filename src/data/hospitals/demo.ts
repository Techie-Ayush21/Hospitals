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
export const cityCareHospital: HospitalConfig = {
  ...panchalHospital,
  name: 'City Care Hospital',
  brandWordmark: 'CITY CARE HOSPITAL',
  brandSubtext: 'Karnal',
  tagline: 'Multispecialty & Emergency Care',
  establishedNote: 'Sector 12, Karnal, Haryana',
  copyrightOwner: 'City Care Hospital, Karnal',

  email: 'reception@citycarehospital.example',

  address: {
    shortLine: 'Sector 12, Karnal, Haryana',
    street: 'Plot 42, Sector 12',
    landmark: 'Near Main Market',
    cityStatePin: 'Karnal, Haryana 132001',
    fullFormatted: 'Plot 42, Near Main Market, Sector 12, Karnal, Haryana 132001',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sector+12+Karnal+Haryana+132001',
    embedUrl:
      'https://maps.google.com/maps?q=Sector%2012%20Karnal%20Haryana%20132001&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  hero: {
    ...panchalHospital.hero,
    trustBadge: 'Trusted Multispecialty Care in Karnal',
    headline: 'Compassionate Specialist Care in Sector 12, Karnal',
    imageAlt:
      'Senior doctor consulting calmly with a patient and family inside a clean consultation room at City Care Hospital',
  },

  facilities: {
    ...panchalHospital.facilities,
    subtext:
      'Every floor at City Care Hospital is organised for straightforward movement — from ground-floor triage and diagnostics to quiet inpatient recovery rooms.',
  },
};

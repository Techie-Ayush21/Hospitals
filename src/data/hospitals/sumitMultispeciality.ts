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
export const sumitMultispecialityHospital: HospitalConfig = {
  ...panchalHospital,
  name: 'Sumit Multispeciality Hospital',
  brandWordmark: 'Sumit Multispeciality Hospital And Heart Care Centre',
  brandSubtext: 'Panipat',
  tagline: 'Multispecialty & Heart Care Centre',
  establishedNote: 'Assandh Rd, near Bharat Petrol Pump, Aggarsain Colony, Panipat, Haryana 132103',
  copyrightOwner: 'Sumit Multispeciality Hospital, Panipat',

  email: 'reception@sumitmultispeciality.example',

  address: {
    shortLine: 'Assandh Road, Panipat, Haryana',
    street: 'Assandh Rd',
    landmark: 'near Bharat Petrol Pump, Aggarsain Colony',
    cityStatePin: 'Panipat, Haryana 132103',
    fullFormatted: 'Assandh Rd, near Bharat Petrol Pump, Aggarsain Colony, Panipat, Haryana 132103',
  },
  maps: {
    directionsUrl:
      'https://maps.app.goo.gl/N7V6A5hWSGtiNN7p8',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3476.2228994266056!2d76.94873299999999!3d29.3930348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ddb612a0a8097%3A0x5fe1ce0ae532b6f9!2sSumit%20multispeciality%20Hospital%20and%20Heart%20Care%20center!5e0!3m2!1sen!2sin!4v1798546683742!5m2!1sen!2sin',
  },

  hero: {
    ...panchalHospital.hero,
    trustBadge: 'Trusted Multispecialty Care in Panipat',
    headline: 'Compassionate Specialist Care on Assandh Road, Panipat',
    imageAlt:
      'Senior doctor consulting calmly with a patient and family inside a clean consultation room at Sumit Multispeciality Hospital',
  },

  facilities: {
    ...panchalHospital.facilities,
    subtext:
      'Every floor at Sumit Multispeciality Hospital is organised for straightforward movement — from ground-floor triage and diagnostics to quiet inpatient recovery rooms.',
  },
};

/**
 * Multi-hospital resolver for pitch demos and single-repo deployments.
 *
 * Resolution priority:
 * 1. URL query param `?h=<id>` (e.g. `https://yoursite.vercel.app/?h=citycare`)
 * 2. Environment variable `VITE_HOSPITAL_ID` (for dedicated client deployments)
 * 3. Default fallback (`panchal`)
 *
 * To add a new hospital for pitching:
 * 1. Copy `src/data/hospitals/demo.ts` -> `src/data/hospitals/<id>.ts`
 * 2. Import and add it to the `hospitals` registry below.
 * 3. Share `https://your-deployed-url/?h=<id>`
 */

import { panchalHospital } from './hospitals/panchal';
import { cityCareHospital } from './hospitals/demo';
import { sumitMultispecialityHospital } from './hospitals/sumitMultispeciality';
import { bougainvilleaHospital } from './hospitals/bougainvillea';
import { panipatHeartHospital } from './hospitals/panipatheart';
import { snHospital } from './hospitals/snhospital';
import { altairHospital } from './hospitals/altair';
import type { Department, Doctor, HospitalConfig } from './types';

export * from './types';

export const hospitals: Record<string, HospitalConfig> = {
  panchal: panchalHospital,
  citycare: cityCareHospital,
  sumitmultispeciality: sumitMultispecialityHospital,
  bougainvillea: bougainvilleaHospital,
  panipatheart: panipatHeartHospital,
  snhospital: snHospital,
  altair: altairHospital,
};

declare global {
  interface Window {
    __HOSPITAL_ID__?: string;
  }
}

const DEFAULT_HOSPITAL_ID = 'panchal';

function resolveHospitalId(): string | null {
  if (typeof window !== 'undefined') {
    // 1. Injected by dist/<id>/index.html for custom WhatsApp/OG previews
    const injectedId = window.__HOSPITAL_ID__?.trim().toLowerCase();
    if (injectedId && injectedId in hospitals) {
      return injectedId;
    }

    // 2. URL query param (?h=<id>) for local dev & backwards compatibility
    const paramId = new URLSearchParams(window.location.search).get('h')?.trim().toLowerCase();
    if (paramId && paramId in hospitals) {
      return paramId;
    }
    if (paramId) {
      return null;
    }
  }

  // 3. Env var for dedicated single-client deployments
  const envId = import.meta.env.VITE_HOSPITAL_ID?.trim().toLowerCase();
  if (envId && envId in hospitals) {
    return envId;
  }

  return null;
}

function adjustAssetPath(path: string): string {
  if (typeof window !== 'undefined' && window.__HOSPITAL_ID__ && path.startsWith('./')) {
    return `../${path.slice(2)}`;
  }
  return path;
}

function withResolvedAssets(config: HospitalConfig): HospitalConfig {
  if (typeof window === 'undefined' || !window.__HOSPITAL_ID__) {
    return config;
  }
  return {
    ...config,
    hero: {
      ...config.hero,
      imageJpg: adjustAssetPath(config.hero.imageJpg),
    },
    doctors: config.doctors.map((doc) => ({
      ...doc,
      photoJpg: adjustAssetPath(doc.photoJpg),
    })),
    facilities: {
      ...config.facilities,
      photos: config.facilities.photos.map((photo) => ({
        ...photo,
        srcJpg: adjustAssetPath(photo.srcJpg),
      })),
    },
  };
}

export const activeHospitalId: string | null = resolveHospitalId();
export const isValidHospital: boolean = activeHospitalId !== null;
export const availableHospitalIds: string[] = Object.keys(hospitals);
export const hospitalData: HospitalConfig = withResolvedAssets(
  activeHospitalId !== null ? hospitals[activeHospitalId] : hospitals[DEFAULT_HOSPITAL_ID]
);

export type TimeSlot = (typeof hospitalData.bookingSlots)[number];

export const ANY_DOCTOR_LABEL = 'First Available Specialist / Duty Doctor';

export function getDepartmentById(id: string): Department | undefined {
  return hospitalData.departments.find((dept) => dept.id === id);
}

export function getDoctorsForDepartment(departmentId: string): Doctor[] {
  if (!departmentId) return hospitalData.doctors;
  return hospitalData.doctors.filter((doc) => doc.departmentId === departmentId);
}

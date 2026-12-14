import type { ImageKey } from './images';

export interface Treatment {
  id: string;
  name: string;
  summary: string;
  detail: string;
  image: ImageKey;
}

export const TREATMENTS: readonly Treatment[] = [
  {
    id: 'skin-rejuvenation',
    name: 'Skin Rejuvenation',
    summary:
      'Peels, microneedling and skin boosters that even out tone and refine texture.',
    detail: '45 to 60 minutes, minimal downtime',
    image: 'rejuvenation',
  },
  {
    id: 'acne-and-scars',
    name: 'Acne & Acne Scars',
    summary:
      'Medical control of active breakouts, followed by scar revision once skin is calm.',
    detail: 'Course of sessions, plan set at consultation',
    image: 'acne',
  },
  {
    id: 'laser-treatments',
    name: 'Laser Treatments',
    summary:
      'Medical-grade lasers for pigmentation, redness, resurfacing and hair reduction.',
    detail: '20 to 45 minutes, settings matched to your skin type',
    image: 'laser',
  },
  {
    id: 'anti-aging',
    name: 'Anti-Aging Treatments',
    summary:
      'Wrinkle-relaxing injectables, fillers and collagen-stimulating therapies, placed with restraint.',
    detail: '30 to 60 minutes, natural-looking results',
    image: 'antiAging',
  },
  {
    id: 'hydrafacial',
    name: 'HydraFacial',
    summary:
      'Cleansing, exfoliation, extraction and hydration in a single comfortable session.',
    detail: '45 minutes, no recovery time',
    image: 'hydrafacial',
  },
  {
    id: 'skin-tightening',
    name: 'Skin Tightening',
    summary:
      'Energy-based treatments that firm the jawline, cheeks and neck without surgery.',
    detail: '60 minutes, gradual improvement over weeks',
    image: 'tightening',
  },
] as const;

export const UNSURE_TREATMENT = { id: 'consultation', name: 'Not sure yet: consultation' } as const;

/**
 * All photography is hosted on Unsplash (free to use under the Unsplash License).
 * Only the photo id is stored here; `Photo` builds responsive URLs from it.
 */
export interface ImageAsset {
  id: string;
  alt: string;
  credit: string;
  /** CSS object-position, to keep the subject framed when cropped. */
  position?: string;
}

export const IMAGES = {
  hero: {
    id: '1728727267814-792db55ce678',
    alt: 'Smiling woman resting her hand against her face',
    credit: 'Look Studio',
    position: '50% 30%',
  },
  clinicRoom: {
    id: '1731514721772-329626f84c8b',
    alt: 'Calm clinic lounge with a table and chairs in soft neutral tones',
    credit: 'kimia kazemi',
  },
  lounge: {
    id: '1731514693674-a32211b63996',
    alt: 'Seating area with two white armchairs and a coffee table',
    credit: 'kimia kazemi',
  },
  rejuvenation: {
    id: '1761718209835-c8586b7dcac0',
    alt: 'Facial treatment with a brush applying white cream to the face',
    credit: 'kimia kazemi',
  },
  acne: {
    id: '1713085085470-fba013d67e65',
    alt: 'Doctor performing a facial peel on a patient',
    credit: 'Look Studio',
  },
  laser: {
    id: '1700760933574-9f0f4ea9aa3b',
    alt: 'Laser treatment device being used on a white towel',
    credit: 'Farhad Ibrahimzade',
  },
  antiAging: {
    id: '1761819922656-d1b77eef49c0',
    alt: 'Patient receiving a thread lift procedure on the face',
    credit: 'Patient Perfect',
  },
  hydrafacial: {
    id: '1761718209708-9ab9ba1c7252',
    alt: 'Woman receiving a cleansing facial treatment',
    credit: 'kimia kazemi',
  },
  tightening: {
    id: '1643684391140-c5056cfd3436',
    alt: 'Woman receiving a firming facial massage',
    credit: 'Dominique Rivas',
  },
  doctor: {
    id: '1758691462651-611d730c5272',
    alt: 'Portrait of a smiling female doctor wearing glasses and a stethoscope',
    credit: 'Vitaly Gariev',
    position: '50% 20%',
  },
  care: {
    id: '1782159981479-0fafb56d3cd6',
    alt: 'Beauty professional applying a soothing facial mask',
    credit: 'Ernesto Samaniego',
  },
  booking: {
    id: '1570172619644-dfd03ed5d881',
    alt: 'Woman relaxing during a facial mask treatment',
    credit: 'Rosa Rafael',
  },
} satisfies Record<string, ImageAsset>;

export type ImageKey = keyof typeof IMAGES;

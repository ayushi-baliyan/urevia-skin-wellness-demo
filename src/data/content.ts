export const CLINIC = {
  name: 'Aurevia Skin & Wellness Clinic',
  shortName: 'Aurevia',
  phone: '+971 4 000 0000',
  phoneHref: 'tel:+97140000000',
  whatsappHref: 'https://wa.me/97140000000',
  email: 'hello@aurevia.example',
  addressLines: ['Villa 14, Al Wasl Road', 'Jumeirah 1, Dubai, UAE'],
  hours: [
    { days: 'Saturday to Thursday', time: '10:00 to 20:00' },
    { days: 'Friday', time: 'By appointment' },
  ],
} as const;

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'why-aurevia', label: 'Why Aurevia' },
  { id: 'specialist', label: 'Specialist' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
] as const;

export const SECTION_IDS = [...NAV_ITEMS.map((item) => item.id), 'book'] as const;

export const PRINCIPLES = [
  {
    title: 'Consultation comes first',
    body: 'We examine your skin, listen to your goals and explain the options before anything is booked.',
  },
  {
    title: 'Evidence over trends',
    body: 'We offer treatments we can stand behind, and tell you plainly when something will not help.',
  },
  {
    title: 'Privacy as standard',
    body: 'Private rooms, discreet scheduling and no crowded waiting area.',
  },
] as const;

export type IconName = 'stethoscope' | 'clipboard' | 'device' | 'pulse';

export const REASONS: ReadonlyArray<{
  icon: IconName;
  title: string;
  body: string;
}> = [
  {
    icon: 'stethoscope',
    title: 'Led by a dermatologist',
    body: 'Every treatment plan is designed and reviewed by a consultant dermatologist, not handed to a template.',
  },
  {
    icon: 'clipboard',
    title: 'A plan built on your skin',
    body: 'Skin type, climate, lifestyle and timing all shape what we recommend, including what to leave out.',
  },
  {
    icon: 'device',
    title: 'Medical-grade technology',
    body: 'Clinical devices that are serviced on schedule and operated by trained clinicians.',
  },
  {
    icon: 'pulse',
    title: 'Aftercare you can reach',
    body: 'Written aftercare, a scheduled review visit and a direct line if something does not feel right.',
  },
];

export const CREDENTIALS = [
  'MBBS, MRCP (Dermatology)',
  'Fellowship in laser and cosmetic dermatology',
  '12 years in clinical practice',
  'English, Arabic and French',
] as const;

export const TESTIMONIALS = [
  {
    quote:
      'I expected a sales pitch. Instead I got forty minutes of questions and a plan in two stages. My skin has been calmer ever since.',
    name: 'Sara M.',
    treatment: 'Acne & Acne Scars',
  },
  {
    quote:
      'Dr. Haddad told me which of the treatments I had asked about I did not need yet. That honesty is why I booked a second visit.',
    name: 'Omar K.',
    treatment: 'Anti-Aging Treatments',
  },
  {
    quote:
      'The room is quiet, the team explains each step, and the aftercare notes were clear. My HydraFacial felt unhurried.',
    name: 'Priya N.',
    treatment: 'HydraFacial',
  },
] as const;

export const FAQS = [
  {
    q: 'Do I need a consultation before my first treatment?',
    a: 'Yes. A consultation lets the dermatologist examine your skin, review your medical history and agree a plan with you. For simple treatments such as a HydraFacial, it can sometimes be done on the same day.',
  },
  {
    q: 'Are the treatments painful?',
    a: 'Most people describe sensations ranging from warmth to a brief sting, depending on the treatment. Where it helps, we use topical numbing and cooling, and we will always explain what to expect first.',
  },
  {
    q: 'How much downtime should I plan for?',
    a: 'It varies. A HydraFacial has none, while a peel or laser session can mean a few days of redness or flaking. You will get a realistic timeline at your consultation so you can plan around events.',
  },
  {
    q: 'Are your treatments suitable for darker skin tones?',
    a: 'Yes, with care. Some lasers and peels carry a higher risk of pigmentation changes on deeper skin tones, so we choose devices, settings and products specifically for your skin type and may recommend a patch test.',
  },
  {
    q: 'How many sessions will I need?',
    a: 'It depends on the concern. Skin boosters and laser courses are usually spaced several weeks apart, while some treatments are single sessions. We give you a likely range before you commit.',
  },
  {
    q: 'What happens after I submit the booking form?',
    a: 'A coordinator contacts you to confirm a time that suits you. In this demo, the form only runs in your browser, so nothing is sent or stored.',
  },
] as const;

export const SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  { label: 'WhatsApp', href: CLINIC.whatsappHref, icon: 'whatsapp' },
] as const;

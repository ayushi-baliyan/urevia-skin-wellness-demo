export interface BookingValues {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  time: string;
  notes: string;
  consent: boolean;
}

export type BookingErrors = Partial<Record<keyof BookingValues, string>>;

export const EMPTY_BOOKING: BookingValues = {
  fullName: '',
  phone: '',
  email: '',
  treatment: '',
  date: '',
  time: '',
  notes: '',
  consent: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?\d{8,15}$/;
const MAX_DAYS_AHEAD = 180;

/** Local calendar date as YYYY-MM-DD (used for the date input's `min`). */
export function toDateInputValue(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, y, m, d] = match;
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  const valid =
    date.getFullYear() === Number(y) &&
    date.getMonth() === Number(m) - 1 &&
    date.getDate() === Number(d);
  return valid ? date : null;
}

export function validateBooking(values: BookingValues, now: Date = new Date()): BookingErrors {
  const errors: BookingErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  const phone = values.phone.replace(/[\s().-]/g, '');
  if (!phone) {
    errors.phone = 'Enter a phone number we can reach you on.';
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Use 8 to 15 digits, optionally starting with +, for example +971 50 123 4567.';
  }

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, like name@example.com.';
  }

  if (!values.treatment) {
    errors.treatment = 'Choose a treatment, or select "Not sure yet" for a consultation.';
  }

  if (!values.date) {
    errors.date = 'Choose a preferred date.';
  } else {
    const chosen = parseDateInput(values.date);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const latest = new Date(today);
    latest.setDate(latest.getDate() + MAX_DAYS_AHEAD);

    if (!chosen) {
      errors.date = 'Enter a valid date.';
    } else if (chosen < today) {
      errors.date = 'Choose today or a future date.';
    } else if (chosen > latest) {
      errors.date = 'We take bookings up to six months ahead. Choose an earlier date.';
    }
  }

  if (!values.time) {
    errors.time = 'Choose a preferred time of day.';
  }

  if (values.notes.length > 500) {
    errors.notes = 'Keep notes under 500 characters.';
  }

  if (!values.consent) {
    errors.consent = 'Please confirm you agree to be contacted about this request.';
  }

  return errors;
}

export function formatLongDate(value: string): string {
  const date = parseDateInput(value);
  if (!date) return value;
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

/** Local-only reference code. Nothing is sent or stored anywhere. */
export function createReference(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `AUR-${out}`;
}

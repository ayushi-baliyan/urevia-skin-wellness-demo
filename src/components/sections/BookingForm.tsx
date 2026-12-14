import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent, FocusEvent, FormEvent, ReactNode } from 'react';
import { TREATMENTS, UNSURE_TREATMENT } from '../../data/treatments';
import { cn } from '../../lib/cn';
import {
  EMPTY_BOOKING,
  createReference,
  formatLongDate,
  toDateInputValue,
  validateBooking,
} from '../../lib/validation';
import type { BookingErrors, BookingValues } from '../../lib/validation';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';

const TIME_SLOTS = [
  { value: 'Morning, 10:00 to 12:00', label: 'Morning (10:00 to 12:00)' },
  { value: 'Afternoon, 12:00 to 16:00', label: 'Afternoon (12:00 to 16:00)' },
  { value: 'Evening, 16:00 to 20:00', label: 'Evening (16:00 to 20:00)' },
] as const;

interface FieldProps {
  id: keyof BookingValues;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: (describedBy: string | undefined) => ReactNode;
  className?: string;
}

function Field({ id, label, error, hint, optional, children, className }: FieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-sage-900">
        {label}
        {optional ? <span className="font-normal text-muted"> (optional)</span> : null}
      </label>
      {children(describedBy)}
      {hint ? (
        <p id={hintId} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm font-medium text-[#A4452F]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface Confirmation {
  reference: string;
  values: BookingValues;
}

interface BookingFormProps {
  /** Treatment id chosen from a treatment card, used to preselect the dropdown. */
  presetTreatment: string;
}

export function BookingForm({ presetTreatment }: BookingFormProps) {
  const [values, setValues] = useState<BookingValues>(EMPTY_BOOKING);
  const [touched, setTouched] = useState<Partial<Record<keyof BookingValues, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const minDate = useMemo(() => toDateInputValue(new Date()), []);
  const errors: BookingErrors = useMemo(() => validateBooking(values), [values]);

  useEffect(() => {
    if (presetTreatment) {
      setValues((current) => ({ ...current, treatment: presetTreatment }));
    }
  }, [presetTreatment]);

  useEffect(() => {
    if (confirmation) confirmationRef.current?.focus();
  }, [confirmation]);

  const visibleError = (key: keyof BookingValues): string | undefined =>
    submitAttempted || touched[key] ? errors[key] : undefined;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value, type } = event.target;
    const next =
      type === 'checkbox' ? (event.target as HTMLInputElement).checked : value;
    setValues((current) => ({ ...current, [name]: next }));
  };

  const handleBlur = (
    event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const name = event.target.name as keyof BookingValues;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    const firstInvalid = (Object.keys(errors) as Array<keyof BookingValues>)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Demo only: nothing leaves the browser. Replace this block with a real API call.
    setSending(true);
    window.setTimeout(() => {
      setConfirmation({ reference: createReference(), values });
      setSending(false);
    }, 700);
  };

  const reset = () => {
    setValues(EMPTY_BOOKING);
    setTouched({});
    setSubmitAttempted(false);
    setConfirmation(null);
  };

  if (confirmation) {
    const { values: v, reference } = confirmation;
    const treatmentName =
      TREATMENTS.find((t) => t.id === v.treatment)?.name ?? UNSURE_TREATMENT.name;
    return (
      <div role="status" className="animate-fade-in text-center md:py-6">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-700">
          <Icon name="check" size={30} strokeWidth={2} />
        </span>
        <h3
          ref={confirmationRef}
          tabIndex={-1}
          className="mt-6 text-3xl focus:outline-none md:text-4xl"
        >
          Request received, {v.fullName.trim().split(' ')[0]}
        </h3>
        <p className="mx-auto mt-4 max-w-md text-muted">
          A coordinator will call you on {v.phone.trim()} to confirm your {treatmentName} visit,
          preferably on {formatLongDate(v.date)}, {v.time.toLowerCase()}.
        </p>
        <p className="mt-6 inline-block rounded-full bg-sand-100 px-5 py-2 text-sm text-sage-900">
          Reference <span className="font-semibold tracking-wider">{reference}</span>
        </p>
        <p className="mx-auto mt-6 max-w-md text-sm text-muted">
          This is a demo. Your details stayed in your browser and were not sent or stored.
        </p>
        <Button variant="secondary" className="mt-8" onClick={reset}>
          Make another request
        </Button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby="form-demo-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full name" error={visibleError('fullName')} className="sm:col-span-2">
          {(describedBy) => (
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              className="field"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('fullName'))}
              aria-describedby={describedBy}
            />
          )}
        </Field>

        <Field id="phone" label="Phone or WhatsApp" error={visibleError('phone')}>
          {(describedBy) => (
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+971 50 123 4567"
              required
              className="field"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('phone'))}
              aria-describedby={describedBy}
            />
          )}
        </Field>

        <Field id="email" label="Email" error={visibleError('email')}>
          {(describedBy) => (
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              required
              className="field"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('email'))}
              aria-describedby={describedBy}
            />
          )}
        </Field>

        <Field id="treatment" label="Treatment" error={visibleError('treatment')} className="sm:col-span-2">
          {(describedBy) => (
            <select
              id="treatment"
              name="treatment"
              required
              className="field"
              value={values.treatment}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('treatment'))}
              aria-describedby={describedBy}
            >
              <option value="">Select a treatment</option>
              {TREATMENTS.map((treatment) => (
                <option key={treatment.id} value={treatment.id}>
                  {treatment.name}
                </option>
              ))}
              <option value={UNSURE_TREATMENT.id}>{UNSURE_TREATMENT.name}</option>
            </select>
          )}
        </Field>

        <Field id="date" label="Preferred date" error={visibleError('date')}>
          {(describedBy) => (
            <input
              id="date"
              name="date"
              type="date"
              min={minDate}
              required
              className="field"
              value={values.date}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('date'))}
              aria-describedby={describedBy}
            />
          )}
        </Field>

        <Field id="time" label="Preferred time" error={visibleError('time')}>
          {(describedBy) => (
            <select
              id="time"
              name="time"
              required
              className="field"
              value={values.time}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('time'))}
              aria-describedby={describedBy}
            >
              <option value="">Select a time of day</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot.value} value={slot.value}>
                  {slot.label}
                </option>
              ))}
            </select>
          )}
        </Field>

        <Field
          id="notes"
          label="Anything we should know?"
          optional
          error={visibleError('notes')}
          hint="Skin concerns, allergies or questions. Please do not include medical records."
          className="sm:col-span-2"
        >
          {(describedBy) => (
            <textarea
              id="notes"
              name="notes"
              rows={3}
              maxLength={600}
              className="field resize-y"
              value={values.notes}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('notes'))}
              aria-describedby={describedBy}
            />
          )}
        </Field>

        <div className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-sand-400 accent-sage-700"
              checked={values.consent}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(visibleError('consent'))}
              aria-describedby={visibleError('consent') ? 'consent-error' : undefined}
            />
            <label htmlFor="consent" className="cursor-pointer text-sm text-muted">
              I agree to be contacted by the clinic about this appointment request.
            </label>
          </div>
          {visibleError('consent') ? (
            <p id="consent-error" className="mt-1.5 text-sm font-medium text-[#A4452F]">
              {visibleError('consent')}
            </p>
          ) : null}
        </div>
      </div>

      {submitAttempted && Object.keys(errors).length > 0 ? (
        <p role="alert" className="mt-6 rounded-xl bg-[#A4452F]/10 px-4 py-3 text-sm font-medium text-[#8A3622]">
          Please fix the highlighted fields and try again.
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={sending}
        className={cn('mt-8 w-full', sending && 'opacity-80')}
      >
        {sending ? 'Sending request' : 'Request appointment'}
      </Button>
      <p id="form-demo-note" className="mt-4 text-center text-sm text-muted">
        Demo form: nothing you enter is sent or stored.
      </p>
    </form>
  );
}

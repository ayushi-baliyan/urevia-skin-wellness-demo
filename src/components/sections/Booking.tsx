import { CLINIC } from '../../data/content';
import { IMAGES } from '../../data/images';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Photo } from '../ui/Photo';
import { BookingForm } from './BookingForm';

interface BookingProps {
  presetTreatment: string;
}

export function Booking({ presetTreatment }: BookingProps) {
  return (
    <section id="book" aria-labelledby="book-title" className="bg-sand-100 py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <h2 id="book-title" className="text-4xl leading-[1.08] md:text-5xl">
            Book your consultation
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted">
            Tell us what you would like to address and when suits you. We will confirm a time by
            phone or WhatsApp within one working day.
          </p>

          <ul className="mt-9 space-y-5 text-sage-900">
            <li className="flex gap-4">
              <Icon name="phone" size={22} className="mt-0.5 shrink-0 text-sage-600" />
              <a href={CLINIC.phoneHref} className="hover:underline">
                {CLINIC.phone}
              </a>
            </li>
            <li className="flex gap-4">
              <Icon name="pin" size={22} className="mt-0.5 shrink-0 text-sage-600" />
              <span>{CLINIC.addressLines.join(', ')}</span>
            </li>
            <li className="flex gap-4">
              <Icon name="clock" size={22} className="mt-0.5 shrink-0 text-sage-600" />
              <span>
                {CLINIC.hours.map((row) => (
                  <span key={row.days} className="block">
                    {row.days}: {row.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>

          <Photo
            image={IMAGES.booking}
            sizes="(min-width: 1024px) 36vw, 92vw"
            className="mt-10 hidden aspect-[16/10] w-full rounded-3xl lg:block"
          />
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-soft sm:p-10">
          <BookingForm presetTreatment={presetTreatment} />
        </div>
      </Container>
    </section>
  );
}

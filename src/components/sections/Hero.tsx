import { IMAGES } from '../../data/images';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Photo } from '../ui/Photo';

const ASSURANCES = [
  'Consultant dermatologist on every plan',
  'Medical-grade devices',
  'Private treatment rooms',
] as const;

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-ivory pt-[4.75rem]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[42rem] w-[42rem] rounded-full bg-sand-100"
      />
      <Container className="relative grid items-center gap-12 pb-20 pt-12 md:pt-16 lg:min-h-[44rem] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28">
        <div>
          <h1
            id="hero-title"
            className="animate-rise text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-[4.5rem]"
            style={delay(100)}
          >
            Dermatology-led skin care, planned around you.
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-lg text-muted" style={delay(260)}>
            Aurevia is a private dermatology and aesthetic clinic in Dubai. Every plan begins with a
            one-to-one consultation, so you understand what your skin needs and what to expect
            before you decide.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap items-center gap-x-8 gap-y-4" style={delay(400)}>
            <Button href="#book" size="lg">
              Book Appointment
            </Button>
            <a
              href="#treatments"
              className="font-medium text-sage-800 underline decoration-sage-400 decoration-1 underline-offset-[6px] transition-colors hover:decoration-sage-800"
            >
              Explore treatments
            </a>
          </div>
          <ul className="animate-rise mt-12 grid gap-3 text-[0.95rem] text-sage-900" style={delay(540)}>
            {ASSURANCES.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                  <Icon name="check" size={15} strokeWidth={2.2} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -left-5 top-6 hidden h-full w-full rounded-t-full rounded-b-[2rem] border border-sage-300 sm:block lg:-left-7"
          />
          <div className="animate-arch-in relative" style={delay(150)}>
            <Photo
              image={IMAGES.hero}
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 448px, 92vw"
              className="aspect-[4/5] w-full rounded-t-full rounded-b-[2rem] shadow-soft"
            />
          </div>
          <div
            className="animate-rise absolute -bottom-5 left-2 right-2 rounded-2xl bg-ivory/95 px-5 py-4 shadow-soft backdrop-blur sm:left-auto sm:right-[-1rem] sm:w-64"
            style={delay(900)}
          >
            <p className="font-display text-xl leading-snug text-sage-900">Jumeirah, Dubai</p>
            <p className="mt-1 text-sm text-muted">Open Saturday to Thursday, 10:00 to 20:00</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

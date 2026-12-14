import { CREDENTIALS } from '../../data/content';
import { IMAGES } from '../../data/images';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Photo } from '../ui/Photo';

export function Specialist() {
  return (
    <section id="specialist" aria-labelledby="specialist-title" className="bg-sand-100 py-20 md:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -right-4 top-5 h-full w-full rounded-t-full rounded-b-[2rem] border border-sage-400/60"
          />
          <Photo
            image={IMAGES.doctor}
            sizes="(min-width: 1024px) 36vw, (min-width: 640px) 448px, 92vw"
            className="relative aspect-[4/5] w-full rounded-t-full rounded-b-[2rem]"
          />
        </div>

        <div>
          <h2 id="specialist-title" className="text-4xl leading-[1.08] md:text-5xl">
            Meet our specialist
          </h2>
          <p className="mt-6 font-display text-3xl text-sage-800">Dr. Layla Haddad</p>
          <p className="mt-1 text-muted">Consultant Dermatologist and Medical Director</p>

          <div className="mt-6 space-y-4 text-muted">
            <p>
              Dr. Haddad leads every consultation at Aurevia. She trained in dermatology in London
              and completed a fellowship in laser and cosmetic dermatology before returning to the
              Gulf, where she has treated patients of all skin tones in the region&rsquo;s demanding
              climate.
            </p>
            <p>
              Her approach is deliberately measured: confirm the diagnosis, treat the cause, and
              add aesthetic treatments only where they will make a visible difference.
            </p>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {CREDENTIALS.map((item) => (
              <li key={item} className="flex gap-3 text-[0.95rem] text-sage-900">
                <Icon name="check" size={18} strokeWidth={2.2} className="mt-1 shrink-0 text-sage-600" />
                {item}
              </li>
            ))}
          </ul>

          <blockquote className="mt-10 border-l-2 border-sage-400 pl-6">
            <p className="font-display text-2xl font-light italic leading-snug text-sage-900">
              Good skin care is mostly patient, accurate and unhurried.
            </p>
            <footer className="mt-3 text-sm text-muted">Dr. Layla Haddad</footer>
          </blockquote>

          <p className="mt-8 text-sm text-muted">
            Fictional profile created for this demo. The photograph is a stock image.
          </p>
        </div>
      </Container>
    </section>
  );
}

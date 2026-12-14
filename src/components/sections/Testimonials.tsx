import { TESTIMONIALS } from '../../data/content';
import { cn } from '../../lib/cn';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .replace('.', '');
}

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading id="testimonials-title" title="What patients say">
          Sample testimonials, written for this demo. Aurevia is a fictional clinic and these are
          not real patients.
        </SectionHeading>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => {
            const featured = index === 1;
            return (
              <li key={item.name}>
                <figure
                  className={cn(
                    'flex h-full flex-col justify-between rounded-3xl p-8 md:p-10',
                    featured
                      ? 'on-dark bg-sage-700 text-ivory lg:-translate-y-4'
                      : 'border border-sand-200 bg-white',
                  )}
                >
                  <blockquote>
                    <p
                      className={cn(
                        'font-display text-[1.4rem] font-light leading-snug',
                        featured ? 'text-ivory' : 'text-sage-900',
                      )}
                    >
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'inline-flex h-12 w-12 items-center justify-center rounded-full font-display text-lg',
                        featured ? 'bg-sage-600 text-ivory' : 'bg-sand-100 text-sage-800',
                      )}
                    >
                      {initials(item.name)}
                    </span>
                    <span>
                      <span className="block font-medium">{item.name}</span>
                      <span className={cn('block text-sm', featured ? 'text-sage-100' : 'text-muted')}>
                        {item.treatment}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

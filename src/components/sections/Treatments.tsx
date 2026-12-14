import { IMAGES } from '../../data/images';
import { TREATMENTS } from '../../data/treatments';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Photo } from '../ui/Photo';
import { SectionHeading } from '../ui/SectionHeading';

interface TreatmentsProps {
  onBook: (treatmentId: string) => void;
}

export function Treatments({ onBook }: TreatmentsProps) {
  return (
    <section id="treatments" aria-labelledby="treatments-title" className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="treatments-title" title="Our treatments">
            Six core treatments, each matched to your skin type and timeline. Results vary, and your
            dermatologist confirms the plan at consultation.
          </SectionHeading>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((treatment) => (
            <li key={treatment.id} className="group lg:[&:nth-child(3n+2)]:mt-14">
              <article>
                <Photo
                  image={IMAGES[treatment.image]}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                  className="aspect-[4/5] w-full rounded-2xl"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <h3 className="mt-6 text-3xl">{treatment.name}</h3>
                <p className="mt-3 text-muted">{treatment.summary}</p>
                <p className="mt-3 flex items-center gap-2 text-sm text-sage-700">
                  <Icon name="clock" size={16} />
                  {treatment.detail}
                </p>
                <button
                  type="button"
                  onClick={() => onBook(treatment.id)}
                  aria-label={`Book ${treatment.name}`}
                  className="mt-5 inline-flex items-center border-b border-sage-400 pb-1 text-[0.95rem] font-medium text-sage-800 transition-colors hover:border-sage-800"
                >
                  Book this treatment
                </button>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import { REASONS } from '../../data/content';
import { IMAGES } from '../../data/images';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Photo } from '../ui/Photo';
import { SectionHeading } from '../ui/SectionHeading';

export function WhyChoose() {
  return (
    <section
      id="why-aurevia"
      aria-labelledby="why-title"
      className="on-dark bg-sage-800 py-20 text-sage-100 md:py-28"
    >
      <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading id="why-title" title="Why choose Aurevia?" invert>
            Good outcomes come from careful assessment and honest advice. That is what we are built
            around.
          </SectionHeading>
          <Photo
            image={IMAGES.care}
            sizes="(min-width: 1024px) 32vw, 92vw"
            className="mt-10 aspect-[5/4] w-full rounded-3xl"
          />
        </div>

        <ul className="grid gap-x-10 gap-y-12 self-center sm:grid-cols-2">
          {REASONS.map((reason) => (
            <li key={reason.title}>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-sage-500 text-sand-200">
                <Icon name={reason.icon} size={26} />
              </span>
              <h3 className="mt-5 text-2xl !text-ivory">{reason.title}</h3>
              <p className="mt-3 text-sage-100/90">{reason.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

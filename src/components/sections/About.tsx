import { PRINCIPLES } from '../../data/content';
import { IMAGES } from '../../data/images';
import { Container } from '../ui/Container';
import { Photo } from '../ui/Photo';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-20 md:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
        <div className="relative pb-16 pr-10 sm:pr-16 lg:pb-20">
          <Photo
            image={IMAGES.clinicRoom}
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="aspect-[4/5] w-full rounded-3xl"
          />
          <Photo
            image={IMAGES.lounge}
            sizes="(min-width: 1024px) 20vw, 45vw"
            className="absolute bottom-0 right-0 aspect-square w-[46%] rounded-2xl ring-[10px] ring-white"
          />
        </div>

        <div>
          <SectionHeading id="about-title" title="A quiet clinic with a medical backbone">
            Aurevia was founded on a simple idea: skin care works best when a doctor listens first.
            Our Jumeirah clinic combines clinical dermatology with the unhurried pace of a private
            practice.
          </SectionHeading>

          <dl className="mt-10 divide-y divide-sand-200 border-y border-sand-200">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="grid gap-1 py-5 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <dt className="font-display text-xl text-sage-900">{item.title}</dt>
                <dd className="text-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

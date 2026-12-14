import { CLINIC, NAV_ITEMS, SOCIALS } from '../../data/content';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-sage-900 text-sage-100">
      <Container className="py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" aria-label="Back to top">
              <Logo invert />
            </a>
            <p className="mt-6 max-w-xs text-[0.95rem] text-sage-200">
              Private dermatology and aesthetic care in Dubai, planned around your skin and your
              schedule.
            </p>
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in a new tab)`}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sage-600 text-sage-100 transition-colors hover:border-sand-200 hover:bg-sage-800 hover:text-sand-100"
                  >
                    <Icon name={social.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-sans text-base font-semibold text-ivory">Explore</h2>
            <ul className="mt-5 space-y-3 text-[0.95rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-sage-200 transition-colors hover:text-ivory">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#book" className="text-sage-200 transition-colors hover:text-ivory">
                  Book Appointment
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="font-sans text-base font-semibold text-ivory">Visit</h2>
            <address className="mt-5 space-y-4 text-[0.95rem] not-italic text-sage-200">
              <p className="flex gap-3">
                <Icon name="pin" size={20} className="mt-1 shrink-0 text-sage-300" />
                <span>
                  {CLINIC.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex gap-3">
                <Icon name="clock" size={20} className="mt-1 shrink-0 text-sage-300" />
                <span>
                  {CLINIC.hours.map((row) => (
                    <span key={row.days} className="block">
                      {row.days}: {row.time}
                    </span>
                  ))}
                </span>
              </p>
            </address>
          </div>

          <div>
            <h2 className="font-sans text-base font-semibold text-ivory">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.95rem] text-sage-200">
              <li className="flex gap-3">
                <Icon name="phone" size={20} className="mt-1 shrink-0 text-sage-300" />
                <a href={CLINIC.phoneHref} className="transition-colors hover:text-ivory">
                  {CLINIC.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Icon name="mail" size={20} className="mt-1 shrink-0 text-sage-300" />
                <a href={`mailto:${CLINIC.email}`} className="break-all transition-colors hover:text-ivory">
                  {CLINIC.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-sage-700 pt-6 text-sm text-sage-300 md:flex-row md:justify-between">
          <p>&copy; {year} {CLINIC.name}.</p>
          <p>Fictional demo clinic. Contact details, people and reviews are samples.</p>
        </div>
      </Container>
    </footer>
  );
}

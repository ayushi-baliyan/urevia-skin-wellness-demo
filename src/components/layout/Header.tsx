import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../../data/content';
import { useScrolled } from '../../hooks/useScrolled';
import { cn } from '../../lib/cn';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Icon } from '../ui/Icon';
import { Logo } from '../ui/Logo';

interface HeaderProps {
  activeId: string;
}

export function Header({ activeId }: HeaderProps) {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
        scrolled || open
          ? 'bg-ivory/95 shadow-[0_1px_0_0_theme(colors.sand.200)] backdrop-blur'
          : 'bg-transparent',
      )}
    >
      <Container className="flex h-[4.75rem] items-center justify-between gap-6">
        <a href="#top" aria-label="Aurevia Skin & Wellness Clinic, back to top" className="shrink-0">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? 'true' : undefined}
                  className={cn(
                    'relative py-2 text-[0.95rem] font-medium transition-colors',
                    'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-sage-700',
                    'after:transition-transform after:duration-300',
                    activeId === item.id
                      ? 'text-sage-900 after:scale-x-100'
                      : 'text-muted after:scale-x-0 hover:text-sage-900 hover:after:scale-x-100',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Button href="#book" className="hidden sm:inline-flex">
            Book Appointment
          </Button>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sage-700/30 text-sage-900 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-menu"
          className="animate-fade-in border-t border-sand-200 bg-ivory lg:hidden"
        >
          <Container as="nav" className="py-6">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <li key={item.id} className="border-b border-sand-200 last:border-b-0">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={activeId === item.id ? 'true' : undefined}
                    className={cn(
                      'flex items-center justify-between py-4 font-display text-2xl font-light',
                      activeId === item.id ? 'text-sage-700' : 'text-ink',
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button href="#book" size="lg" className="mt-6 w-full" onClick={() => setOpen(false)}>
              Book Appointment
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

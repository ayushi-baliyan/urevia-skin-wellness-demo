import { cn } from '../../lib/cn';

interface LogoProps {
  className?: string;
  invert?: boolean;
}

export function Logo({ className, invert }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path
          d="M6 29V16a11 11 0 0 1 22 0v13"
          stroke={invert ? '#E8DCC8' : '#475D44'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12.5 29V17a4.5 4.5 0 0 1 9 0v12"
          stroke={invert ? '#A9BD9C' : '#8AA37D'}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.65rem] font-normal tracking-tight',
            invert ? 'text-ivory' : 'text-sage-900',
          )}
        >
          Aurevia
        </span>
        <span
          className={cn(
            'mt-1 text-[0.72rem] tracking-[0.06em]',
            invert ? 'text-sage-200' : 'text-sage-600',
          )}
        >
          Skin &amp; Wellness Clinic
        </span>
      </span>
    </span>
  );
}

import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface SectionHeadingProps {
  id: string;
  title: string;
  children?: ReactNode;
  className?: string;
  invert?: boolean;
}

export function SectionHeading({ id, title, children, className, invert }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <h2
        id={id}
        className={cn('text-4xl leading-[1.08] md:text-5xl', invert && '!text-ivory')}
      >
        {title}
      </h2>
      {children ? (
        <p className={cn('mt-5 text-lg', invert ? 'text-sage-100' : 'text-muted')}>{children}</p>
      ) : null}
    </div>
  );
}

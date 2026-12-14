import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'light';
type Size = 'md' | 'lg';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type AnchorProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

const VARIANTS: Record<Variant, string> = {
  primary:
    'bg-sage-700 text-ivory hover:bg-sage-800 active:bg-sage-900 disabled:bg-sage-400',
  secondary:
    'border border-sage-700/40 text-sage-800 hover:border-sage-700 hover:bg-sage-700/5',
  light: 'bg-ivory text-sage-900 hover:bg-white',
};

const SIZES: Record<Size, string> = {
  md: 'h-11 px-6 text-[0.95rem]',
  lg: 'h-14 px-8 text-base',
};

export function Button(props: AnchorProps | NativeButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide',
    'transition-colors duration-200 disabled:cursor-not-allowed',
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...anchor } = props;
    return (
      <a className={classes} {...anchor}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...native } = props;
  return (
    <button type="button" className={classes} {...native}>
      {children}
    </button>
  );
}

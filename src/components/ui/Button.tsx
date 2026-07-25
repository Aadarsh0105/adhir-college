import React from 'react';
import { twMerge } from 'tailwind-merge';

type Variant = 'cta' | 'brand' | 'outline' | 'ghost';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  as?: 'button' | 'a';
  href?: string;
  variant?: Variant;
  size?: 'md' | 'lg';
  children: React.ReactNode;
};

const base =
'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 disabled:opacity-60 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  cta: 'cta-gradient text-white shadow-soft hover:shadow-lift hover:-translate-y-0.5',
  brand: 'bg-ink text-white hover:bg-ink/90 dark:bg-white dark:text-ink hover:-translate-y-0.5 shadow-soft',
  outline:
  'border border-line bg-white/60 text-ink hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-transparent dark:text-white dark:hover:border-brand-soft',
  ghost: 'text-ink hover:bg-ink/5 dark:text-white dark:hover:bg-white/10'
};

const sizes = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base'
};

export function Button({
  as = 'button',
  href,
  variant = 'brand',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = twMerge(base, variants[variant], sizes[size], className);
  if (as === 'a') {
    return (
      <a href={href} className={classes} {...props as React.AnchorHTMLAttributes<HTMLAnchorElement>}>
        {children}
      </a>);

  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>);

}
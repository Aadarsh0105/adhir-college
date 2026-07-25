import React from 'react';

type SectionProps = {
  id?: string;
  children: React.ReactNode;
  className?: string;
  alt?: boolean;
  container?: boolean;
};

export function Section({ id, children, className = '', alt = false, container = true }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-20 sm:py-28 ${alt ? 'bg-surface dark:bg-slate-900/40' : 'bg-white dark:bg-slate-950'} ${className}`}>
      
      {container ? <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">{children}</div> : children}
    </section>);

}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center'





}: {eyebrow?: string;title: React.ReactNode;intro?: string;align?: 'center' | 'left';}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'}`}>
      {eyebrow &&
      <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand dark:border-brand-soft/30 dark:bg-brand-soft/10 dark:text-brand-soft">
          {eyebrow}
        </span>
      }
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl md:text-[2.75rem] md:leading-tight">
        {title}
      </h2>
      {intro && <p className="mt-4 text-base leading-relaxed text-muted dark:text-slate-400 sm:text-lg">{intro}</p>}
    </div>);

}
import React from 'react';
import { ShieldCheckIcon } from 'lucide-react';
import { TRUST } from '../../lib/data';
import { Reveal } from '../ui/Reveal';

export function TrustIndicators() {
  return (
    <section className="relative z-10 -mt-8 bg-transparent">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-line bg-white p-5 shadow-lift dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
          {TRUST.map((t, i) =>
          <Reveal key={t.title} delay={i * 0.08} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand-soft/15 dark:text-brand-soft">
                <ShieldCheckIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink dark:text-white">{t.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted dark:text-slate-400">{t.desc}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>);

}
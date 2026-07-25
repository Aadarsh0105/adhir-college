import React from 'react';
import { QuoteIcon } from 'lucide-react';
import { LEADERS } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function Principal() {
  const principal = LEADERS[0];
  return (
    <Section id="leadership" alt>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl brand-gradient shadow-lift">
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-7xl font-bold text-white/90">{principal.initials}</span>
              </div>
            </div>
            <div className="absolute -bottom-5 left-1/2 w-64 -translate-x-1/2 rounded-2xl border border-line bg-white p-4 text-center shadow-lift dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-semibold text-ink dark:text-white">{principal.name}</p>
              <p className="text-xs text-brand dark:text-brand-soft">{principal.role} · {principal.qual}</p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading align="left" eyebrow="Principal’s Message" title="“Great teachers change the world, one child at a time.”" />
          <QuoteIcon className="mt-6 h-10 w-10 text-brand/30 dark:text-brand-soft/40" />
          <div className="mt-3 space-y-4 text-base leading-relaxed text-muted dark:text-slate-400">
            <p>
              At Adhir College of Education, we believe teaching is the most noble and transformative
              of professions. Our purpose is to prepare educators who are not only academically
              accomplished, but deeply empathetic and endlessly curious.
            </p>
            <p>
              Every classroom, laboratory and mentorship on our campus is designed to help you find
              your voice as a teacher. I warmly invite you to begin your journey with us — and to
              shape tomorrow’s learners, today.
            </p>
          </div>
          <p className="mt-6 font-[cursive] text-2xl text-ink dark:text-white">{principal.name}</p>
          <p className="text-sm text-muted dark:text-slate-400">{principal.role}, {principal.qual}</p>
        </div>
      </div>

      {/* Leadership team */}
      <div className="mt-20">
        <h3 className="text-center text-xl font-semibold text-ink dark:text-white">Leadership Team</h3>
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {LEADERS.map((l, i) =>
          <Reveal key={l.name} delay={i * 0.08}>
              <div className="rounded-2xl border border-line bg-white p-5 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full brand-gradient text-lg font-bold text-white">
                  {l.initials}
                </span>
                <p className="mt-3 text-sm font-semibold text-ink dark:text-white">{l.name}</p>
                <p className="text-xs text-brand dark:text-brand-soft">{l.role}</p>
                <p className="mt-1 text-xs text-muted dark:text-slate-500">{l.qual}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </Section>);

}
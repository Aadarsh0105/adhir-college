import React from 'react';
import * as Icons from 'lucide-react';
import { WHY } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function WhyChoose() {
  return (
    <Section id="why" alt>
      <SectionHeading
        eyebrow="Why Adhir College"
        title="Everything you need to become a great teacher."
        intro="Six reasons families across West Bengal trust us with the most important years of a teaching career." />
      
      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WHY.map((item, i) => {
          const Icon = (Icons as Record<string, React.ComponentType<{className?: string;}>>)[item.icon + 'Icon'] || Icons.SparklesIcon;
          return (
            <Reveal key={item.title} delay={i * 0.06}>
              <article className="group h-full rounded-2xl border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white dark:bg-brand-soft/15 dark:text-brand-soft">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted dark:text-slate-400">{item.desc}</p>
              </article>
            </Reveal>);

        })}
      </div>
    </Section>);

}
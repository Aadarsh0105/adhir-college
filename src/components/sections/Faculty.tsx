import React from 'react';
import { LinkedinIcon, MailIcon, AwardIcon, BookOpenIcon } from 'lucide-react';
import { FACULTY } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function Faculty() {
  return (
    <Section id="faculty">
      <SectionHeading
        eyebrow="Our Faculty"
        title="Learn from mentors who care."
        intro="Experienced educators and researchers dedicated to your growth as a reflective, capable teacher." />
      
      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FACULTY.map((f, i) =>
        <Reveal key={f.name} delay={i * 0.06}>
            <article className="group h-full overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900">
              <div className="relative flex h-40 items-center justify-center" style={{ backgroundColor: `${f.color}12` }}>
                <span
                className="flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold text-white shadow-lift"
                style={{ backgroundColor: f.color }}>
                
                  {f.initials}
                </span>
                <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold" style={{ color: f.color }}>
                  {f.exp}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-ink dark:text-white">{f.name}</h3>
                <p className="text-sm font-medium" style={{ color: f.color }}>{f.dept}</p>
                <dl className="mt-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted dark:text-slate-400">
                    <AwardIcon className="h-4 w-4 shrink-0" /> {f.qual}
                  </div>
                  <div className="flex items-center gap-2 text-muted dark:text-slate-400">
                    <BookOpenIcon className="h-4 w-4 shrink-0" /> {f.research}
                  </div>
                </dl>
                <div className="mt-5 flex gap-2 border-t border-line pt-4 dark:border-slate-800">
                  <a href="#" aria-label={`${f.name} on LinkedIn`} className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-ocean hover:text-white dark:bg-slate-800">
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                  <a href="#contact" aria-label={`Email ${f.name}`} className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-brand hover:text-white dark:bg-slate-800">
                    <MailIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </Section>);

}
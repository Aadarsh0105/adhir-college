import React from 'react';
import { CheckIcon } from 'lucide-react';
import { FACILITIES, AMENITIES, IMAGES } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function Facilities() {
  return (
    <Section id="facilities" alt>
      <SectionHeading
        eyebrow="Campus & Infrastructure"
        title="A campus designed to inspire learning."
        intro="Immersive, modern spaces — from a light-filled library to smart classrooms and specialised labs." />
      

      <div className="mt-16 space-y-16 lg:space-y-24">
        {FACILITIES.map((f, i) => {
          const reversed = i % 2 === 1;
          return (
            <div key={f.name} className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal y={40} className={reversed ? 'lg:order-2' : ''}>
                <div className="group overflow-hidden rounded-2xl shadow-lift">
                  <img
                    src={IMAGES[f.img as keyof typeof IMAGES]}
                    alt={f.name}
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-96" />
                  
                </div>
              </Reveal>
              <Reveal delay={0.1} className={reversed ? 'lg:order-1' : ''}>
                <span className="text-sm font-semibold uppercase tracking-wider text-brand dark:text-brand-soft">
                  0{i + 1}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-ink dark:text-white sm:text-3xl">{f.name}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted dark:text-slate-400">{f.desc}</p>
                <ul className="mt-5 space-y-2">
                  {f.points.map((p) =>
                  <li key={p} className="flex items-center gap-2 text-sm text-ink dark:text-slate-200">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-grass/15 text-grass">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {p}
                    </li>
                  )}
                </ul>
              </Reveal>
            </div>);

        })}
      </div>

      <div className="mt-20">
        <h3 className="text-center text-lg font-semibold text-ink dark:text-white">Plus everything else you’d expect</h3>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {AMENITIES.map((a, i) =>
          <Reveal key={a} delay={i * 0.04}>
              <span className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink shadow-soft dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
                {a}
              </span>
            </Reveal>
          )}
        </div>
      </div>
    </Section>);

}
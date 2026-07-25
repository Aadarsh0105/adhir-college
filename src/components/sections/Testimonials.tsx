import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeftIcon, ChevronRightIcon, StarIcon, QuoteIcon, PlayIcon } from 'lucide-react';
import { TESTIMONIALS } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const t = TESTIMONIALS[index];

  const go = (d: number) => {
    setDir(d);
    setIndex((i) => (i + d + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <Section id="testimonials" alt>
      <SectionHeading
        eyebrow="Testimonials"
        title="Voices from our community."
        intro="Hear from the students and graduates who’ve made Adhir College their launchpad." />
      

      <div className="mx-auto mt-14 max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-8 shadow-lift dark:border-slate-800 dark:bg-slate-900 sm:p-12">
          <QuoteIcon className="h-12 w-12 text-brand/15 dark:text-brand-soft/25" />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              
              <div className="mt-2 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) =>
                <StarIcon key={i} className="h-5 w-5 fill-gold text-gold" />
                )}
              </div>
              <blockquote className="mt-4 text-lg leading-relaxed text-ink dark:text-slate-200 sm:text-xl">
                “{t.quote}”
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white" style={{ backgroundColor: t.color }}>
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink dark:text-white">{t.name}</p>
                  <p className="text-xs text-muted dark:text-slate-400">{t.course}</p>
                </div>
                <button className="ml-auto hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:text-slate-200 sm:inline-flex">
                  <PlayIcon className="h-3.5 w-3.5" /> Watch story
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) =>
            <button
              key={i}
              onClick={() => {setDir(i > index ? 1 : -1);setIndex(i);}}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-8 bg-brand dark:bg-brand-soft' : 'w-2 bg-line dark:bg-slate-700'}`} />

            )}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </Section>);

}
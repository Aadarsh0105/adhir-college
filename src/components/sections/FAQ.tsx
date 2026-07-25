import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PlusIcon, SearchIcon } from 'lucide-react';
import { FAQS } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';

export function FAQ() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
  }, [query]);

  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="Answers to common questions."
        intro="Can’t find what you’re looking for? Reach out to our admissions team any time." />
      

      <div className="mx-auto mt-10 max-w-3xl">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions…"
            aria-label="Search FAQs"
            className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-4 text-sm text-ink shadow-soft outline-none transition-colors focus:border-brand dark:border-slate-800 dark:bg-slate-900 dark:text-white" />
          
        </div>

        <div className="mt-6 space-y-3">
          {filtered.map((f) => {
            const realIndex = FAQS.indexOf(f);
            const isOpen = open === realIndex;
            return (
              <div key={f.q} className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <button
                  onClick={() => setOpen(isOpen ? null : realIndex)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  
                  <span className="text-sm font-semibold text-ink dark:text-white sm:text-base">{f.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand dark:bg-brand-soft/15 dark:text-brand-soft">
                    <PlusIcon className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen &&
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                    
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted dark:text-slate-400">{f.a}</p>
                    </motion.div>
                  }
                </AnimatePresence>
              </div>);

          })}
          {filtered.length === 0 &&
          <p className="py-8 text-center text-sm text-muted">No questions match “{query}”.</p>
          }
        </div>
      </div>
    </Section>);

}
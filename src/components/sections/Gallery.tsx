import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XIcon, ExpandIcon } from 'lucide-react';
import { IMAGES } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';

type Item = {src: string;cat: string;label: string;tall?: boolean;};

const ITEMS: Item[] = [
{ src: IMAGES.campuslife, cat: 'Campus Life', label: 'Annual Cultural Fest', tall: true },
{ src: IMAGES.library, cat: 'Academics', label: 'Digital Library' },
{ src: IMAGES.classroom, cat: 'Academics', label: 'Smart Classroom' },
{ src: IMAGES.lab, cat: 'Labs', label: 'ICT Lab', tall: true },
{ src: IMAGES.hero, cat: 'Campus Life', label: 'Campus Courtyard' },
{ src: IMAGES.classroom, cat: 'Academics', label: 'Interactive Learning' }];


const CATS = ['All', 'Campus Life', 'Academics', 'Labs'];

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState<Item | null>(null);
  const visible = filter === 'All' ? ITEMS : ITEMS.filter((i) => i.cat === filter);

  return (
    <Section id="gallery">
      <SectionHeading
        eyebrow="Gallery"
        title="Life at Adhir, in pictures."
        intro="A glimpse into our classrooms, labs, celebrations and everyday campus moments." />
      

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {CATS.map((c) =>
        <button
          key={c}
          onClick={() => setFilter(c)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          filter === c ?
          'bg-ink text-white dark:bg-white dark:text-ink' :
          'border border-line bg-white text-muted hover:text-ink dark:border-slate-800 dark:bg-slate-900 dark:hover:text-white'}`
          }>
          
            {c}
          </button>
        )}
      </div>

      <div className="masonry mt-10">
        <AnimatePresence>
          {visible.map((item, i) =>
          <motion.button
            key={item.label + i}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            onClick={() => setActive(item)}
            className="group relative block w-full overflow-hidden rounded-2xl shadow-soft">
            
              <img
              src={item.src}
              alt={item.label}
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
              item.tall ? 'h-96' : 'h-64'}`
              } />
            
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-night/80 via-night/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">{item.cat}</span>
                <span className="mt-1 text-lg font-semibold text-white">{item.label}</span>
              </div>
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100">
                <ExpandIcon className="h-4 w-4" />
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {active &&
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-night/90 p-4 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActive(null)}>
          
            <button
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setActive(null)}
            aria-label="Close">
            
              <XIcon className="h-6 w-6" />
            </button>
            <motion.figure
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}>
            
              <img src={active.src} alt={active.label} className="max-h-[80vh] w-full object-contain" />
              <figcaption className="bg-white p-4 text-center text-sm font-medium text-ink dark:bg-slate-900 dark:text-white">
                {active.label} · <span className="text-muted">{active.cat}</span>
              </figcaption>
            </motion.figure>
          </motion.div>
        }
      </AnimatePresence>
    </Section>);

}
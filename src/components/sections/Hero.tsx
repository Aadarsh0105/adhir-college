import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  DownloadIcon,
  BadgeCheckIcon,
  BuildingIcon,
  BriefcaseIcon,
  WifiIcon,
  BellRingIcon,
  BookOpenIcon } from
'lucide-react';
import { IMAGES, STATS } from '../../lib/data';
import { Button } from '../ui/Button';
import { Counter } from '../ui/Counter';

const FLOATING = [
{ icon: BadgeCheckIcon, title: 'NCTE Approved', sub: 'Certified programmes', tone: 'text-brand', pos: 'left-0 top-2' },
{ icon: BuildingIcon, title: 'University Affiliated', sub: 'Recognised degrees', tone: 'text-ocean', pos: 'right-2 top-24' },
{ icon: BriefcaseIcon, title: 'Placement Support', sub: '40+ partner schools', tone: 'text-grass', pos: 'left-6 top-48' },
{ icon: WifiIcon, title: 'Smart Campus', sub: 'Digital-first learning', tone: 'text-sky', pos: 'right-0 top-72' }];


export function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-night">
      <div className="absolute inset-0">
        <img src={IMAGES.hero} alt="Students on the Adhir College campus" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/70 to-night/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/40" />
      </div>

      {/* floating decorative shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-brand/30 blur-3xl animate-float" />
        <div className="absolute right-10 top-1/3 h-64 w-64 rounded-full bg-ocean/25 blur-3xl animate-float-slow" />
        <div className="absolute bottom-10 left-1/3 h-56 w-56 rounded-full bg-sky/20 blur-3xl animate-float" />
      </div>

      <div className="relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-12 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
            
            <BellRingIcon className="h-3.5 w-3.5 text-gold" />
            Admissions Open · 2026–27 Session
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            
            Shape Tomorrow’s
            <br />
            <span className="text-gradient">Educators Today.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            
            A premium teacher-education institution in Nadia, West Bengal — where reflective
            pedagogy, modern facilities and real classroom practice come together to build
            the educators of tomorrow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-wrap gap-3">
            
            <Button as="a" href="#contact" variant="cta" size="lg">
              Apply Now <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button as="a" href="#courses" variant="outline" size="lg" className="border-white/30 bg-white/10 text-white hover:border-white hover:text-white">
              <DownloadIcon className="h-4 w-4" /> Download Prospectus
            </Button>
            <Button as="a" href="#courses" variant="ghost" size="lg" className="text-white hover:bg-white/10">
              <BookOpenIcon className="h-4 w-4" /> Explore Courses
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4">
            
            {STATS.map((s) =>
            <div key={s.label}>
                <dd className="text-2xl font-bold text-white sm:text-3xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-1 text-xs font-medium text-white/60">{s.label}</dt>
              </div>
            )}
          </motion.dl>
        </div>

        {/* Floating premium cards */}
        <div className="relative hidden h-[26rem] lg:col-span-5 lg:block">
          {FLOATING.map((card, i) =>
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute ${card.pos} w-60`}>
            
              <div className="glass-card rounded-2xl border border-white/25 p-4 shadow-glass">
                <div className="flex items-center gap-3">
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 ${card.tone} dark:bg-white/90`}>
                    <card.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{card.title}</p>
                    <p className="text-xs text-white/70">{card.sub}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}
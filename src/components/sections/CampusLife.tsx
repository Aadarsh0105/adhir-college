import React from 'react';
import * as Icons from 'lucide-react';
import { CLUBS, IMAGES } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

const HIGHLIGHTS = [
'Sports & Athletics', 'Cultural Activities', 'Annual Fest — Utsav',
'Workshops & Seminars', 'Community Outreach', 'Student Achievements'];


export function CampusLife() {
  return (
    <Section id="campus-life" alt>
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <SectionHeading
            align="left"
            eyebrow="Campus Life"
            title="More than a degree — a community."
            intro="Beyond the classroom, students grow through clubs, sports, festivals and outreach that build confidence, character and lifelong friendships." />
          
          <div className="mt-6 grid grid-cols-2 gap-3">
            {HIGHLIGHTS.map((h) =>
            <div key={h} className="flex items-center gap-2 text-sm text-ink dark:text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {h}
              </div>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.1} y={40} className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-2xl shadow-lift">
            <img src={IMAGES.campuslife} alt="Students celebrating at a campus festival" className="h-80 w-full object-cover sm:h-[26rem]" />
          </div>
        </Reveal>
      </div>

      <div className="mt-16">
        <h3 className="text-center text-lg font-semibold text-ink dark:text-white">Student Clubs & Societies</h3>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CLUBS.map((club, i) => {
            const Icon = (Icons as Record<string, React.ComponentType<{className?: string;}>>)[club.icon + 'Icon'] || Icons.StarIcon;
            return (
              <Reveal key={club.name} delay={i * 0.05}>
                <div className="group flex flex-col items-center gap-3 rounded-2xl border border-line bg-white p-5 text-center shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white dark:bg-brand-soft/15 dark:text-brand-soft">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-xs font-medium text-ink dark:text-slate-200">{club.name}</span>
                </div>
              </Reveal>);

          })}
        </div>
      </div>
    </Section>);

}
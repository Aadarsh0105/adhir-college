import React from 'react';
import { TrendingUpIcon, GraduationCapIcon, UsersIcon, TargetIcon, BriefcaseIcon } from 'lucide-react';
import { PLACEMENT_STATS, RECRUITERS, ALUMNI } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Counter } from '../ui/Counter';

const STAT_ICONS = [TrendingUpIcon, BriefcaseIcon, TargetIcon, GraduationCapIcon];

const SERVICES = [
{ title: 'Interview Training', desc: 'Mock interviews, demo classes and confidence coaching.' },
{ title: 'Career Guidance', desc: 'One-on-one mentoring on teaching career pathways.' },
{ title: 'Internships', desc: 'Structured placements with partner schools each year.' },
{ title: 'Skill Workshops', desc: 'Resume, communication and classroom-tech workshops.' }];


export function Placement() {
  return (
    <Section id="placement">
      <SectionHeading
        eyebrow="Placement Cell"
        title="From graduation to great classrooms."
        intro="A dedicated cell that trains, mentors and connects our graduates with leading schools and institutions." />
      

      <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {PLACEMENT_STATS.map((s, i) => {
          const Icon = STAT_ICONS[i];
          return (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="rounded-2xl border border-line bg-white p-6 text-center shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand-soft/15 dark:text-brand-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-3xl font-bold text-ink dark:text-white">
                  <Counter to={s.value} suffix={s.suffix} decimals={(s as {decimals?: number;}).decimals ?? 0} />
                </p>
                <p className="mt-1 text-xs text-muted dark:text-slate-400">{s.label}</p>
              </div>
            </Reveal>);

        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-2xl border border-line bg-surface p-6 dark:border-slate-800 dark:bg-slate-900/50 sm:p-8">
            <h3 className="text-lg font-semibold text-ink dark:text-white">Training & Support</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {SERVICES.map((s) =>
              <div key={s.title}>
                  <p className="text-sm font-semibold text-ink dark:text-white">{s.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted dark:text-slate-400">{s.desc}</p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-2xl border border-line bg-surface p-6 dark:border-slate-800 dark:bg-slate-900/50 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-ink dark:text-white">
              <UsersIcon className="h-5 w-5 text-brand dark:text-brand-soft" /> Recruiting Partners
            </h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {RECRUITERS.map((r) =>
              <span key={r} className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-soft dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {r}
                </span>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Alumni success */}
      <div className="mt-16">
        <h3 className="text-center text-lg font-semibold text-ink dark:text-white">Alumni Success Stories</h3>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {ALUMNI.map((a, i) =>
          <Reveal key={a.name} delay={i * 0.08}>
              <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft dark:border-slate-800 dark:bg-slate-900">
                <span className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold text-white" style={{ backgroundColor: a.color }}>
                  {a.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink dark:text-white">{a.name}</p>
                  <p className="text-xs text-muted dark:text-slate-400">{a.role}</p>
                  <p className="text-xs text-brand dark:text-brand-soft">Batch of {a.year}</p>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </Section>);

}
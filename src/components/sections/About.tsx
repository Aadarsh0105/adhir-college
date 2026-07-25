import React from 'react';
import { EyeIcon, TargetIcon, CheckCircle2Icon } from 'lucide-react';
import { IMAGES } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function About() {
  return (
    <Section id="about">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-lift">
              <img
                src={IMAGES.classroom}
                alt="A smart classroom at Adhir College"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              
            </div>
            <div className="absolute -bottom-6 -right-4 hidden w-48 rounded-2xl border border-line bg-white p-4 shadow-lift dark:border-slate-800 dark:bg-slate-900 sm:block">
              <p className="text-3xl font-bold text-brand dark:text-brand-soft">18+</p>
              <p className="mt-1 text-xs text-muted dark:text-slate-400">Years shaping educators across West Bengal</p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow="About the College"
            title="A calm, modern home for future teachers."
            intro="Adhir College of Education, set in Pattabukahuda, Nadia, is dedicated to nurturing skilled, compassionate and reflective educators. We blend rigorous academics with real classroom practice inside a warm, student-first campus." />
          
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Reveal className="rounded-2xl border border-line bg-surface p-5 dark:border-slate-800 dark:bg-slate-900/50">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand-soft/15 dark:text-brand-soft">
                <EyeIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink dark:text-white">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-slate-400">
                To be a centre of excellence in teacher education, empowering educators who transform classrooms and communities.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl border border-line bg-surface p-5 dark:border-slate-800 dark:bg-slate-900/50">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ocean/10 text-ocean">
                <TargetIcon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-ink dark:text-white">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-slate-400">
                To deliver holistic, practice-driven education that develops competent, ethical and innovative teaching professionals.
              </p>
            </Reveal>
          </div>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {['Learner-centred pedagogy', 'Experienced mentor faculty', 'Modern digital campus', 'Strong placement network'].map((p) =>
            <li key={p} className="flex items-center gap-2 text-sm text-ink dark:text-slate-200">
                <CheckCircle2Icon className="h-4 w-4 shrink-0 text-grass" /> {p}
              </li>
            )}
          </ul>
        </div>
      </div>
    </Section>);

}
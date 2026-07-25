import React, { useState } from 'react';
import {
  ArrowRightIcon,
  DownloadIcon,
  ClockIcon,
  GraduationCapIcon,
  BriefcaseIcon,
  BookMarkedIcon,
  UsersIcon,
  ClipboardCheckIcon } from
'lucide-react';
import { COURSES, Course } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

function CourseCard({ course, index }: {course: Course;index: number;}) {
  const [tab, setTab] = useState<'curriculum' | 'careers'>('curriculum');
  return (
    <Reveal delay={index * 0.1}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition-all duration-300 hover:shadow-lift dark:border-slate-800 dark:bg-slate-900">
        <div className="relative p-7" style={{ backgroundColor: `${course.accent}0D` }}>
          <div className="absolute right-6 top-6 h-16 w-16 rounded-2xl" style={{ backgroundColor: `${course.accent}1A` }} />
          <span
            className="relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
            style={{ backgroundColor: course.accent }}>
            
            <GraduationCapIcon className="h-3.5 w-3.5" /> {course.tag}
          </span>
          <h3 className="relative mt-4 text-3xl font-bold text-ink dark:text-white">{course.name}</h3>
          <p className="relative mt-2 flex items-center gap-2 text-sm text-muted dark:text-slate-400">
            <ClockIcon className="h-4 w-4" /> {course.duration}
          </p>
        </div>

        <div className="flex flex-1 flex-col p-7">
          <p className="text-sm leading-relaxed text-muted dark:text-slate-400">{course.overview}</p>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex gap-3">
              <dt className="flex w-32 shrink-0 items-center gap-1.5 font-medium text-ink dark:text-slate-200">
                <ClipboardCheckIcon className="h-4 w-4 text-brand dark:text-brand-soft" /> Eligibility
              </dt>
              <dd className="text-muted dark:text-slate-400">{course.eligibility}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="flex w-32 shrink-0 items-center gap-1.5 font-medium text-ink dark:text-slate-200">
                <UsersIcon className="h-4 w-4 text-brand dark:text-brand-soft" /> Teaching
              </dt>
              <dd className="text-muted dark:text-slate-400">{course.teaching}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="flex w-32 shrink-0 items-center gap-1.5 font-medium text-ink dark:text-slate-200">
                <BookMarkedIcon className="h-4 w-4 text-brand dark:text-brand-soft" /> Internship
              </dt>
              <dd className="text-muted dark:text-slate-400">{course.internship}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <div className="flex gap-2 rounded-full bg-surface p-1 dark:bg-slate-800">
              <button
                onClick={() => setTab('curriculum')}
                className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === 'curriculum' ? 'bg-white text-ink shadow-soft dark:bg-slate-950 dark:text-white' : 'text-muted'}`
                }>
                
                Curriculum
              </button>
              <button
                onClick={() => setTab('careers')}
                className={`flex-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab === 'careers' ? 'bg-white text-ink shadow-soft dark:bg-slate-950 dark:text-white' : 'text-muted'}`
                }>
                
                Careers
              </button>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {(tab === 'curriculum' ? course.curriculum : course.careers).map((item) =>
              <li
                key={item}
                className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                
                  {tab === 'careers' && <BriefcaseIcon className="mr-1 inline h-3 w-3 text-muted" />}
                  {item}
                </li>
              )}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap gap-3 pt-2">
            <Button as="a" href="#contact" variant="cta" size="md">
              Apply <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button as="a" href="#contact" variant="outline" size="md">
              <DownloadIcon className="h-4 w-4" /> Brochure
            </Button>
          </div>
        </div>
      </article>
    </Reveal>);

}

export function Courses() {
  return (
    <Section id="courses">
      <SectionHeading
        eyebrow="Featured Courses"
        title="Programmes built for real classrooms."
        intro="Two career-defining, NCTE-approved teacher-education programmes — each pairing rigorous theory with hands-on school practice." />
      
      <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2">
        {COURSES.map((course, i) =>
        <CourseCard key={course.id} course={course} index={i} />
        )}
      </div>
    </Section>);

}
import React from 'react';
import {
  MegaphoneIcon,
  AwardIcon,
  FileTextIcon,
  CalendarIcon,
  DownloadIcon,
  ArrowUpRightIcon } from
'lucide-react';
import { NOTICES, EVENTS } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

const ICONS: Record<string, React.ComponentType<{className?: string;}>> = {
  admission: MegaphoneIcon,
  scholarship: AwardIcon,
  exam: FileTextIcon,
  event: CalendarIcon,
  download: DownloadIcon
};

export function NoticeBoard() {
  return (
    <Section id="notices" alt>
      <SectionHeading
        eyebrow="Notice Board"
        title="Stay in the loop."
        intro="Latest notices, upcoming events and downloads — all in one place." />
      

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Notices timeline */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h3 className="text-lg font-semibold text-ink dark:text-white">Latest Notices</h3>
            <ol className="mt-6 space-y-6 border-l border-line dark:border-slate-800">
              {NOTICES.map((n, i) => {
                const Icon = ICONS[n.type] || MegaphoneIcon;
                return (
                  <Reveal as="li" key={n.title} delay={i * 0.06} className="relative pl-8">
                    <span className="absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full bg-brand text-white">
                      <Icon className="h-3 w-3" />
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-brand dark:text-brand-soft">{n.tag}</span>
                      <span className="text-xs text-muted">· {n.date}</span>
                    </div>
                    <a href="#contact" className="group mt-1 flex items-start gap-1 text-sm font-medium text-ink hover:text-brand dark:text-slate-200 dark:hover:text-brand-soft">
                      {n.title}
                      <ArrowUpRightIcon className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </Reveal>);

              })}
            </ol>
          </div>
        </div>

        {/* Upcoming events */}
        <div className="lg:col-span-2">
          <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <h3 className="text-lg font-semibold text-ink dark:text-white">Upcoming Events</h3>
            <div className="mt-6 space-y-4">
              {EVENTS.map((e, i) =>
              <Reveal key={e.title} delay={i * 0.06}>
                  <div className="flex items-center gap-4 rounded-xl border border-line p-3 transition-colors hover:border-brand/40 hover:bg-surface dark:border-slate-800 dark:hover:bg-slate-800/50">
                    <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl brand-gradient text-white">
                      <span className="text-lg font-bold leading-none">{e.day}</span>
                      <span className="text-[10px] uppercase tracking-wider">{e.month}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink dark:text-white">{e.title}</p>
                      <p className="text-xs text-muted dark:text-slate-400">{e.place}</p>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>);

}
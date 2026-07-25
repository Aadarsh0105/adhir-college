import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { ADMISSION_STEPS } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function Admission() {
  return (
    <Section id="admission">
      <SectionHeading
        eyebrow="Admission Process"
        title="Four simple steps to enrol."
        intro="A transparent, guided journey — our admissions team supports you at every stage." />
      
      <div className="relative mt-16">
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-line dark:bg-slate-800 lg:block" />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ADMISSION_STEPS.map((step, i) =>
          <Reveal key={step.title} delay={i * 0.1} className="relative text-center">
              <span className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-white text-lg font-bold shadow-lift dark:border-slate-950 dark:bg-slate-900">
                <span className="flex h-full w-full items-center justify-center rounded-full brand-gradient text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 text-base font-semibold text-ink dark:text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted dark:text-slate-400">{step.desc}</p>
            </Reveal>
          )}
        </div>
      </div>
      <div className="mt-12 flex justify-center">
        <Button as="a" href="#contact" variant="cta" size="lg">
          Start Your Application <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </Section>);

}
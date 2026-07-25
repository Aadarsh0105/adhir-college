import React from 'react';
import { ArrowRightIcon, DownloadIcon } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';

export function CTABanner() {
  return (
    <section className="bg-white py-16 dark:bg-slate-950 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl brand-gradient px-6 py-14 text-center shadow-lift sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 right-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                Admissions for 2026–27 are open.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/85 sm:text-lg">
                Take the first step toward a rewarding teaching career. Apply today or download the
                prospectus to learn more.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button as="a" href="#contact" variant="cta" size="lg" className="cta-gradient shadow-lift">
                  Apply Now <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button as="a" href="#courses" variant="outline" size="lg" className="border-white/40 bg-white/10 text-white hover:border-white hover:text-white">
                  <DownloadIcon className="h-4 w-4" /> Download Prospectus
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>);

}
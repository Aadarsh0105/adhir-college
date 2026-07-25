import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCapIcon, MenuIcon, MoonIcon, SunIcon, XIcon, ChevronRightIcon } from 'lucide-react';
import { NAV_LINKS, COLLEGE, COURSES } from '../../lib/data';
import { useTheme } from '../../lib/theme';
import { Button } from '../ui/Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled ? 'glass border-b border-line/70 dark:border-slate-800' : 'bg-transparent'}`
      }>
      
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-white shadow-soft">
            <GraduationCapIcon className="h-5 w-5" />
          </span>
          <span className="flex flex-col leading-none">
            <span className={`text-sm font-bold tracking-tight ${scrolled ? 'text-ink dark:text-white' : 'text-white'}`}>
              Adhir College
            </span>
            <span className={`text-[10px] font-medium uppercase tracking-widest ${scrolled ? 'text-muted' : 'text-white/70'}`}>
              of Education
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) =>
          <div key={link.href} className="group relative">
              <a
              href={link.href}
              className={`nav-underline text-sm font-medium transition-colors ${
              scrolled ? 'text-ink hover:text-brand dark:text-slate-200' : 'text-white/90 hover:text-white'}`
              }>
              
                {link.label}
              </a>
              {link.label === 'Courses' &&
            <div className="pointer-events-none absolute left-1/2 top-full z-50 mt-4 w-[26rem] -translate-x-1/2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:mt-3 group-hover:opacity-100">
                  <div className="rounded-2xl border border-line bg-white p-3 shadow-lift dark:border-slate-800 dark:bg-slate-900">
                    <div className="grid grid-cols-2 gap-2">
                      {COURSES.map((c) =>
                  <a
                    key={c.id}
                    href="#courses"
                    className="rounded-xl p-3 transition-colors hover:bg-surface dark:hover:bg-slate-800">
                    
                          <p className="text-sm font-semibold text-ink dark:text-white">{c.name}</p>
                          <p className="mt-0.5 text-xs text-muted dark:text-slate-400">{c.tag}</p>
                          <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-brand dark:text-brand-soft">
                            Learn more <ChevronRightIcon className="h-3 w-3" />
                          </span>
                        </a>
                  )}
                    </div>
                  </div>
                </div>
            }
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            scrolled ?
            'border-line text-ink hover:bg-surface dark:border-slate-700 dark:text-white dark:hover:bg-slate-800' :
            'border-white/25 text-white hover:bg-white/10'}`
            }>
            
            {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
          </button>
          <Button as="a" href="#contact" variant="cta" size="md" className="hidden sm:inline-flex">
            Contact us
          </Button>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={`flex h-10 w-10 items-center justify-center rounded-full lg:hidden ${
            scrolled ? 'text-ink dark:text-white' : 'text-white'}`
            }>
            
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open &&
        <>
            <motion.div
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)} />
          
            <motion.aside
            className="fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col bg-white p-6 shadow-lift dark:bg-slate-900 lg:hidden"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}>
            
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-ink dark:text-white">Menu</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-ink dark:text-white">
                  <XIcon className="h-6 w-6" />
                </button>
              </div>
              <div className="mt-8 flex flex-col gap-1">
                {NAV_LINKS.map((link) =>
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-ink transition-colors hover:bg-surface dark:text-slate-200 dark:hover:bg-slate-800">
                
                    {link.label}
                  </a>
              )}
              </div>
              <div className="mt-auto space-y-3">
                <Button as="a" href="#contact" variant="cta" size="lg" className="w-full" onClick={() => setOpen(false)}>
                  Apply Now
                </Button>
                <p className="text-center text-xs text-muted dark:text-slate-400">{COLLEGE.phone}</p>
              </div>
            </motion.aside>
          </>
        }
      </AnimatePresence>
    </header>);

}
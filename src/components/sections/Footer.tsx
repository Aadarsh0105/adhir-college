import React, { useState } from 'react';
import {
  GraduationCapIcon,
  MapPinIcon,
  MailIcon,
  PhoneIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
  SendIcon,
  ArrowUpIcon } from
'lucide-react';
import { COLLEGE } from '../../lib/data';

const COLS = [
{ title: 'Quick Links', links: [['About', '#about'], ['Why Adhir', '#why'], ['Campus', '#facilities'], ['Gallery', '#gallery'], ['Contact', '#contact']] },
{ title: 'Courses', links: [['B.Ed', '#courses'], ['D.El.Ed', '#courses'], ['Admission Process', '#admission'], ['Faculty', '#faculty']] },
{ title: 'Resources', links: [['Notice Board', '#notices'], ['Placements', '#placement'], ['Scholarships', '#notices'], ['Downloads', '#notices'], ['FAQ', '#faq']] }];


export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="bg-night text-slate-300">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-6">
          {/* About */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl brand-gradient text-white">
                <GraduationCapIcon className="h-5 w-5" />
              </span>
              <span className="text-base font-bold text-white">Adhir College of Education</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              A premium teacher-education institution nurturing skilled, compassionate educators in
              Nadia, West Bengal.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2"><MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-soft" /> {COLLEGE.location}</li>
              <li className="flex items-center gap-2"><MailIcon className="h-4 w-4 shrink-0 text-brand-soft" /> {COLLEGE.email}</li>
              <li className="flex items-center gap-2"><PhoneIcon className="h-4 w-4 shrink-0 text-brand-soft" /> {COLLEGE.phone}</li>
            </ul>
          </div>

          {COLS.map((col) =>
          <div key={col.title}>
              <h4 className="text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(([label, href]) =>
              <li key={label}>
                    <a href={href} className="text-sm text-slate-400 transition-colors hover:text-white">{label}</a>
                  </li>
              )}
              </ul>
            </div>
          )}

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-1">
            <h4 className="text-sm font-semibold text-white">Newsletter</h4>
            <p className="mt-4 text-sm text-slate-400">Get admissions updates & events in your inbox.</p>
            <form
              onSubmit={(e) => {e.preventDefault();if (email) {setSubscribed(true);setEmail('');}}}
              className="mt-4">
              
              <div className="flex overflow-hidden rounded-full border border-slate-700 bg-slate-800/60 focus-within:border-brand-soft">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-white outline-none placeholder:text-slate-500" />
                
                <button type="submit" aria-label="Subscribe" className="flex items-center justify-center px-4 text-white cta-gradient">
                  <SendIcon className="h-4 w-4" />
                </button>
              </div>
              {subscribed && <p className="mt-2 text-xs text-grass">Thanks for subscribing!</p>}
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} {COLLEGE.name}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <a href="#" className="transition-colors hover:text-white">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
            <a href="#" className="transition-colors hover:text-white">Sitemap</a>
          </div>
          <div className="flex gap-2">
            {[FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon].map((Icon, i) =>
            <a key={i} href="#" aria-label="Social link" className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-colors hover:bg-brand hover:text-white">
                <Icon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <a
        href="#home"
        aria-label="Back to top"
        className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full brand-gradient text-white shadow-lift transition-transform hover:-translate-y-1">
        
        <ArrowUpIcon className="h-5 w-5" />
      </a>
    </footer>);

}
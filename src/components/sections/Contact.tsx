import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MapPinIcon,
  MailIcon,
  PhoneIcon,
  ClockIcon,
  Loader2Icon,
  CheckCircle2Icon,
  XCircleIcon,
  SendIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon } from
'lucide-react';
import { COLLEGE, COURSES } from '../../lib/data';
import { Section, SectionHeading } from '../ui/Section';
import { Button } from '../ui/Button';

/**
 * SMTP-READY CONTACT FORM
 * ------------------------------------------------------------------
 * This form is designed to POST to a secure backend endpoint that
 * relays the message over SMTP. NEVER expose SMTP credentials on the
 * frontend. Configure these on your server / serverless function
 * (Node.js + Express, Vercel Functions, EmailJS, or Resend API):
 *
 *   SMTP_HOST      = "smtp.yourprovider.com"
 *   SMTP_PORT      = 587
 *   SMTP_USERNAME  = "<your-smtp-username>"
 *   SMTP_PASSWORD  = "<your-smtp-password>"   // server-side only!
 *   RECIPIENT_EMAIL= "admissions@adhircollege.ac.in"
 *
 * Point CONTACT_ENDPOINT at your handler, e.g. "/api/contact".
 */
const CONTACT_ENDPOINT = '/api/contact';

type FormState = {
  name: string;
  phone: string;
  email: string;
  course: string;
  subject: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMPTY: FormState = { name: '', phone: '', email: '', course: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const validate = (): boolean => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email address.';
    if (!form.course) e.course = 'Please select a course.';
    if (!form.subject.trim()) e.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      // Replace this simulated call with a real POST to your SMTP relay:
      // const res = await fetch(CONTACT_ENDPOINT, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(form),
      // });
      // if (!res.ok) throw new Error('Failed');
      await new Promise((r) => setTimeout(r, 1600));
      void CONTACT_ENDPOINT;
      setStatus('success');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const fieldClass = (key: keyof FormState) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-brand dark:bg-slate-900 dark:text-white ${
  errors[key] ? 'border-red-400' : 'border-line dark:border-slate-700'}`;


  return (
    <Section id="contact" alt>
      <SectionHeading
        eyebrow="Contact & Admissions"
        title="Let’s start your journey."
        intro="Have a question or ready to apply? Send us an enquiry and our admissions team will get back to you shortly." />
      

      <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* Info + map */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900">
            <ul className="space-y-5">
              {[
              { icon: MapPinIcon, label: 'Address', value: COLLEGE.location },
              { icon: MailIcon, label: 'Email', value: COLLEGE.email },
              { icon: PhoneIcon, label: 'Phone', value: COLLEGE.phone },
              { icon: ClockIcon, label: 'Office Hours', value: COLLEGE.hours }].
              map((item) =>
              <li key={item.label} className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand-soft/15 dark:text-brand-soft">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{item.label}</p>
                    <p className="mt-0.5 text-sm font-medium text-ink dark:text-slate-200">{item.value}</p>
                  </div>
                </li>
              )}
            </ul>
            <div className="mt-6 flex gap-2">
              {[FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon].map((Icon, i) =>
              <a key={i} href="#" aria-label="Social link" className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-muted transition-colors hover:bg-brand hover:text-white dark:bg-slate-800">
                  <Icon className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line shadow-soft dark:border-slate-800">
            <iframe
              title="Adhir College location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=88.35%2C23.35%2C88.65%2C23.55&layer=mapnik"
              className="h-56 w-full grayscale"
              loading="lazy" />
            
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-white p-6 shadow-lift dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-3">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-semibold text-ink dark:text-slate-200">Full Name</label>
              <input id="name" value={form.name} onChange={update('name')} placeholder="Your name" className={fieldClass('name')} />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-ink dark:text-slate-200">Phone</label>
              <input id="phone" value={form.phone} onChange={update('phone')} placeholder="+91 …" className={fieldClass('phone')} />
              {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-ink dark:text-slate-200">Email</label>
              <input id="email" type="email" value={form.email} onChange={update('email')} placeholder="you@email.com" className={fieldClass('email')} />
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="course" className="mb-1.5 block text-xs font-semibold text-ink dark:text-slate-200">Course of Interest</label>
              <select id="course" value={form.course} onChange={update('course')} className={fieldClass('course')}>
                <option value="">Select a course</option>
                {COURSES.map((c) =>
                <option key={c.id} value={c.name}>{c.name} — {c.tag}</option>
                )}
                <option value="Other">Other / General Enquiry</option>
              </select>
              {errors.course && <p className="mt-1 text-xs text-red-500">{errors.course}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold text-ink dark:text-slate-200">Subject</label>
              <input id="subject" value={form.subject} onChange={update('subject')} placeholder="How can we help?" className={fieldClass('subject')} />
              {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-ink dark:text-slate-200">Message</label>
              <textarea id="message" rows={4} value={form.message} onChange={update('message')} placeholder="Tell us a little about your enquiry…" className={fieldClass('message')} />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <Button type="submit" variant="cta" size="lg" disabled={status === 'sending'}>
              {status === 'sending' ?
              <>
                  <Loader2Icon className="h-4 w-4 animate-spin" /> Sending…
                </> :

              <>
                  Send Enquiry <SendIcon className="h-4 w-4" />
                </>
              }
            </Button>
            <p className="text-xs text-muted dark:text-slate-500">We reply within 1–2 working days.</p>
          </div>
        </form>
      </div>

      {/* Success / Error modals */}
      <AnimatePresence>
        {(status === 'success' || status === 'error') &&
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-night/50 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setStatus('idle')}>
          
            <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-lift dark:bg-slate-900">
            
              {status === 'success' ?
            <>
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-grass/15 text-grass">
                    <CheckCircle2Icon className="h-9 w-9" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink dark:text-white">Enquiry Sent!</h3>
                  <p className="mt-2 text-sm text-muted dark:text-slate-400">
                    Thank you for reaching out. Our admissions team will get back to you shortly.
                  </p>
                </> :

            <>
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
                    <XCircleIcon className="h-9 w-9" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-ink dark:text-white">Something went wrong</h3>
                  <p className="mt-2 text-sm text-muted dark:text-slate-400">
                    We couldn’t send your enquiry. Please try again or email us directly.
                  </p>
                </>
            }
              <Button variant="brand" size="md" className="mt-6 w-full" onClick={() => setStatus('idle')}>
                {status === 'success' ? 'Done' : 'Try Again'}
              </Button>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>
    </Section>);

}
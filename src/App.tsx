import React, { useEffect } from 'react';
import { ThemeProvider } from './lib/theme';
import { COLLEGE } from './lib/data';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { TrustIndicators } from './components/sections/TrustIndicators';
import { About } from './components/sections/About';
import { WhyChoose } from './components/sections/WhyChoose';
import { Courses } from './components/sections/Courses';
import { Principal } from './components/sections/Principal';
import { Admission } from './components/sections/Admission';
import { Facilities } from './components/sections/Facilities';
import { Gallery } from './components/sections/Gallery';
import { CampusLife } from './components/sections/CampusLife';
import { Faculty } from './components/sections/Faculty';
import { NoticeBoard } from './components/sections/NoticeBoard';
import { Placement } from './components/sections/Placement';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { CTABanner } from './components/sections/CTABanner';
import { Footer } from './components/sections/Footer';

function useSeo() {
  useEffect(() => {
    document.title = `${COLLEGE.name} · Shape Tomorrow’s Educators Today`;

    const meta = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const description =
    'Adhir College of Education, Nadia — a premium, NCTE-approved teacher-education institution offering B.Ed & D.El.Ed with modern facilities, expert faculty and placement support.';
    meta('name', 'description', description);
    meta('property', 'og:title', COLLEGE.name);
    meta('property', 'og:description', description);
    meta('property', 'og:type', 'website');

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      name: COLLEGE.name,
      description,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Pattabukahuda',
        addressLocality: 'Nadia',
        addressRegion: 'West Bengal',
        addressCountry: 'IN'
      },
      email: COLLEGE.email,
      telephone: COLLEGE.phone
    };
    let script = document.getElementById('ld-org') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'ld-org';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, []);
}

export function App() {
  useSeo();
  return (
    <ThemeProvider>
      <div className="min-h-screen w-full bg-white font-sans text-ink antialiased dark:bg-slate-950 dark:text-white">
        <Navbar />
        <main>
          <Hero />
          <TrustIndicators />
          <About />
          <WhyChoose />
          <Courses />
          <Principal />
          <Admission />
          <Facilities />
          <Gallery />
          <CampusLife />
          <Faculty />
          <NoticeBoard />
          <Placement />
          <Testimonials />
          <FAQ />
          <Contact />
          <CTABanner />
        </main>
        <Footer />
      </div>
    </ThemeProvider>);

}
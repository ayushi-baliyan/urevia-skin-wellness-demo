import { useCallback, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { About } from './components/sections/About';
import { Booking } from './components/sections/Booking';
import { Faq } from './components/sections/Faq';
import { Hero } from './components/sections/Hero';
import { Specialist } from './components/sections/Specialist';
import { Testimonials } from './components/sections/Testimonials';
import { Treatments } from './components/sections/Treatments';
import { WhyChoose } from './components/sections/WhyChoose';
import { SECTION_IDS } from './data/content';
import { useActiveSection } from './hooks/useActiveSection';

export default function App() {
  const activeId = useActiveSection(SECTION_IDS);
  const [presetTreatment, setPresetTreatment] = useState('');

  const bookTreatment = useCallback((treatmentId: string) => {
    setPresetTreatment(treatmentId);
    document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', '#book');
    // Move focus into the form once the scroll has settled.
    window.setTimeout(() => {
      document.getElementById('fullName')?.focus({ preventScroll: true });
    }, 700);
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sage-800 focus:px-5 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>
      <Header activeId={activeId} />
      <main id="main">
        <Hero />
        <About />
        <Treatments onBook={bookTreatment} />
        <WhyChoose />
        <Specialist />
        <Testimonials />
        <Faq />
        <Booking presetTreatment={presetTreatment} />
      </main>
      <Footer />
    </>
  );
}

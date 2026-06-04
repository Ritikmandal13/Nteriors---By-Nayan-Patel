import { useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Philosophy from './components/Philosophy';
import ImageStrip from './components/ImageStrip';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollRevealMultiple } from './hooks/useScrollReveal';

function App() {
  // Global scroll reveal for elements with the .reveal class
  useScrollRevealMultiple('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-clip');

  // Keyboard support for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const lightbox = document.querySelector('.lightbox.active');
      if (!lightbox) return;

      if (e.key === 'Escape') {
        (document.querySelector('.lightbox-close') as HTMLButtonElement)?.click();
      } else if (e.key === 'ArrowLeft') {
        (document.querySelector('.lightbox-prev') as HTMLButtonElement)?.click();
      } else if (e.key === 'ArrowRight') {
        (document.querySelector('.lightbox-next') as HTMLButtonElement)?.click();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Services />
        <ImageStrip />
        <Portfolio />
        <Philosophy />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

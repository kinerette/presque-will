'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroAnimated from '@/components/HeroAnimated';
import Contact from '@/components/Contact';
import Prestations from '@/components/Prestations';
import Instagram from '@/components/Instagram';
import About from '@/components/About';
import Reviews from '@/components/Reviews';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import ClientAnimations from '@/components/ClientAnimations';
import SiteLoader from '@/components/SiteLoader';

export default function SiteContent() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadComplete = () => {
    // Ensure we're at the top when content is revealed
    window.scrollTo(0, 0);
    setIsLoaded(true);
  };

  return (
    <>
      {/* Loading screen - blocks everything until ready */}
      {!isLoaded && <SiteLoader onLoadComplete={handleLoadComplete} />}

      {/* Main site content - hidden until loaded */}
      <div
        className={`transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <Header />
        <HeroAnimated />
        <Prestations />
        <Contact />
        <Instagram />
        <Reviews />
        <About />
        <FAQ />
        <Footer />
        <ClientAnimations />
      </div>
    </>
  );
}

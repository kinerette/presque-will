'use client';

import { useEffect, useState } from 'react';

export default function Reviews() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    // Charger le script Elfsight
    const timer = setTimeout(() => {
      const existingScript = document.querySelector('script[src="https://elfsightcdn.com/platform.js"]');
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://elfsightcdn.com/platform.js';
        script.async = true;
        document.head.appendChild(script);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [isClient]);

  return (
    <section className="w-full py-20 bg-black">

      <div className="container mx-auto px-6 relative z-10">
        {/* En-tête de section */}
        <div className="text-center mb-16">
          {/* Ligne décorative supérieure */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
            <div className="mx-4 w-2 h-2 bg-gold-primary rotate-45"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
          </div>

          {/* Titre */}
          <h2
            className="text-4xl md:text-5xl text-white mb-6"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              letterSpacing: '0.02em',
              textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
            }}
          >
            AVIS CLIENTS
          </h2>

          {/* Sous-titre */}
          <p
            className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 300,
              letterSpacing: '0.01em',
              lineHeight: '1.6',
            }}
          >
            Découvrez ce que nos clients pensent de nos services
          </p>

          {/* Ligne décorative inférieure */}
          <div className="flex items-center justify-center mt-8">
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
            <div className="mx-4 w-2 h-2 bg-gold-primary rotate-45"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
          </div>
        </div>

        {/* Elfsight Google Reviews | Untitled Google Reviews */}
        <div className="flex justify-center">
          {isClient && (
            <div 
              className="elfsight-app-da69eaeb-428f-490f-ad15-30c8e7ed88ad" 
              data-elfsight-app-lazy
              style={{ minHeight: '200px', width: '100%', maxWidth: '800px' }}
            />
          )}
        </div>
        
        {/* Fallback si le widget ne charge pas */}
        <div className="text-center mt-8">
          <p className="text-white/60 text-sm">
            Vous pouvez aussi consulter nos avis sur{' '}
            <a 
              href="https://www.google.com/maps" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-yellow-600 hover:text-yellow-500 underline"
            >
              Google Maps
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
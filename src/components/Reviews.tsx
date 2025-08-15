'use client';

import { useEffect, useState } from 'react';

export default function Reviews() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    // Attendre que le div soit dans le DOM avant de charger le script
    const timer = setTimeout(() => {
      const existingScript = document.querySelector('script[src="https://grwapi.net/widget.min.js"]');
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://grwapi.net/widget.min.js';
        script.async = true;
        script.onload = () => {
          console.log('Widget script loaded');
          // Forcer le rechargement du widget après un délai
          setTimeout(() => {
            if (window.GRW) {
              window.GRW.init();
            }
          }, 100);
        };
        document.head.appendChild(script);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [isClient]);

  return (
    <section className="w-full py-20 texture-grain relative overflow-hidden">
      {/* Background avec dégradé */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 70% 80%, rgba(184, 147, 51, 0.06) 0%, transparent 50%),
            linear-gradient(135deg, var(--deep-black) 0%, var(--rich-black) 50%, var(--wood-dark) 100%)
          `,
        }}
      />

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

        {/* Widget d'avis Google Reviews */}
        <div className="flex justify-center">
          {isClient && (
            <div
              className="review-widget_net"
              data-uuid="9fa3938b-f9e0-414a-afd1-e9f739fbf457"
              data-template="2"
              data-lang="fr"
              data-theme="light"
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
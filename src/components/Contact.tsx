'use client';

import { useEffect, useState } from 'react';

export default function Contact() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    // Charger le script Acuity Scheduling
    const timer = setTimeout(() => {
      const existingScript = document.querySelector('script[src="https://embed.acuityscheduling.com/js/embed.js"]');
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://embed.acuityscheduling.com/js/embed.js';
        script.type = 'text/javascript';
        document.head.appendChild(script);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [isClient]);


  return (
    <section id="contact" className="w-full py-20 pb-32 bg-black">

      <div className="container mx-auto px-6 relative z-10">
        {/* Titre style héros */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl text-white mb-4"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 900,
              letterSpacing: '0',
              textShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
              lineHeight: 1
            }}
          >
            PRENEZ RENDEZ-VOUS
          </h2>
          
          <div
            className="text-xs md:text-sm text-white"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 300,
              letterSpacing: '0.5em',
              textShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
              marginTop: '0.5rem'
            }}
          >
            — RÉSERVATION EN LIGNE —
          </div>
        </div>

        {/* Iframe de réservation Acuity */}
        <div className="flex justify-center mt-12 mb-16">
          {isClient && (
            <div className="w-full max-w-5xl">
              <iframe 
                src="https://app.acuityscheduling.com/schedule.php?owner=36645825&ref=embedded_csp" 
                title="Prendre rendez-vous" 
                width="100%" 
                height="900" 
                frameBorder="0" 
                allow="payment"
                style={{ border: 'none', borderRadius: '8px' }}
              />
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

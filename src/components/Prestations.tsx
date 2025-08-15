'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Prestations() {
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

      {/* Grain texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Titre style héros */}
        <div className="text-center mb-16">
          <h1
            className="text-3xl md:text-4xl text-white mb-4"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 900,
              letterSpacing: '0',
              textShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
              lineHeight: 1
            }}
          >
            NOS SERVICES
          </h1>
          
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
            — EXCELLENCE & SAVOIR-FAIRE —
          </div>
        </div>

        {/* Carousel d'images */}
        <ServiceCarousel />

        {/* Bouton CTA style héros */}
        <div className="text-center mt-8">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="luxury-btn luxury-btn-primary group"
          >
            <span className="relative z-10">PRENDRE RENDEZ-VOUS</span>
            <div className="luxury-btn-glow"></div>
          </button>
        </div>
      </div>
    </section>
  );
}

function ServiceCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const allImages = [
    '/IMG_4694.PNG',
    '/IMG_4695.PNG', 
    '/IMG_4702.PNG',
    '/IMG_4700.PNG',
    '/IMG_4633_new.jpg',
    '/IMG_4702_new.PNG',
    '/IMG_4701_new.jpg'
  ];

  // Détection mobile côté client seulement
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const maxIndex = isMobile ? allImages.length - 1 : allImages.length - 3;
        return prev >= maxIndex ? 0 : prev + 1;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, allImages.length, isMobile]);

  return (
    <div 
      className="relative max-w-5xl mx-auto mb-12"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="overflow-hidden rounded-lg shadow-2xl">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ 
            transform: `translateX(-${currentIndex * (100 / 3)}%)`,
          }}
        >
          {allImages.map((image, index) => (
            <div key={index} className="w-full md:w-1/3 flex-shrink-0 relative px-2">
              <div className="aspect-[3/4] relative overflow-hidden bg-black/10 rounded-lg">
                <Image
                  src={image}
                  alt={`Service Will Cuts ${index + 1}`}
                  fill
                  className="object-contain transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={index === 0}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <button
        onClick={() => setCurrentIndex((prev) => {
          const maxIndex = isMobile ? allImages.length - 1 : allImages.length - 3;
          return prev <= 0 ? maxIndex : prev - 1;
        })}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={() => setCurrentIndex((prev) => {
          const maxIndex = isMobile ? allImages.length - 1 : allImages.length - 3;
          return prev >= maxIndex ? 0 : prev + 1;
        })}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

    </div>
  );
}
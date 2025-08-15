'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Prestations() {
  return (
    <section id="services" className="w-full py-20 bg-black">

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

        {/* Section Notre Approche - Design asymétrique premium */}
        <div className="mt-16 mb-20 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
            
            {/* Colonne Gauche - Titre, ligne signature et bouton */}
            <div className="lg:col-span-1">
              <h2 
                className="text-2xl md:text-3xl text-white mb-4 text-left"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  lineHeight: 1.2
                }}
              >
                NOTRE<br />APPROCHE
              </h2>
              
              {/* Ligne signature dorée */}
              <div 
                className="w-16 h-0.5 bg-gold-primary mb-8"
                style={{
                  background: 'linear-gradient(90deg, var(--gold-primary) 0%, var(--gold-muted) 100%)'
                }}
              />

              {/* Bouton CTA - Desktop seulement */}
              <div className="text-left hidden lg:block">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="luxury-btn luxury-btn-primary group"
                >
                  <span className="relative z-10">PRENDRE RENDEZ-VOUS</span>
                  <div className="luxury-btn-glow"></div>
                </button>
              </div>
            </div>

            {/* Colonne Droite - Contenu uniquement */}
            <div className="lg:col-span-2">
              {/* Texte principal aligné à gauche */}
              <div 
                className="text-base md:text-lg text-white/90 leading-relaxed text-left"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 300,
                  lineHeight: 1.7,
                  letterSpacing: '0.3px'
                }}
              >
                <p className="mb-5">
                  Chez Will Cuts, une coupe de cheveux va au-delà de la simple technique.
                </p>
                
                <p className="mb-5">
                  Le salon adopte une approche de{' '}
                  <strong className="text-gold-primary font-semibold">coiffeur-visagiste</strong>{' '}
                  où{' '}
                  <strong className="text-gold-primary font-medium">une attention particulière est portée à la morphologie de votre visage</strong>{' '}
                  pour trouver le style qui le sublimera.
                </p>
                
                <p className="mb-5">
                  L'objectif est de créer une{' '}
                  <span className="text-gold-primary font-medium">harmonie parfaite</span>{' '}
                  entre vos traits et votre look, pour un résultat qui vous ressemble, à la fois naturel et évident.
                </p>
                
                <p className="mb-6 lg:mb-0">
                  C'est cette expertise qui positionne Will Cuts comme un{' '}
                  <span className="text-white font-medium">barbier de référence au Grand-Saconnex</span>, 
                  pour une allure soignée et sur-mesure.
                </p>
              </div>

              {/* Bouton CTA - Mobile seulement */}
              <div className="text-left lg:hidden mt-6">
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="luxury-btn luxury-btn-primary group"
                >
                  <span className="relative z-10">PRENDRE RENDEZ-VOUS</span>
                  <div className="luxury-btn-glow"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const allImages = [
    '/IMG_4694.PNG',
    '/IMG_4695.PNG', 
    '/IMG_4702.PNG',
    '/IMG_4700.PNG',
    '/IMG_4633_new.jpg',
    '/IMG_4702_new.PNG'
  ];

  // Détection mobile côté client seulement
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Intersection Observer pour détecter quand le carousel entre dans la vue
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1, // Déclenche dès que 10% du carousel est visible
        rootMargin: '50px 0px 0px 0px' // Déclenche 50px avant que le carousel soit visible
      }
    );

    if (carouselRef.current) {
      observer.observe(carouselRef.current);
    }

    return () => {
      if (carouselRef.current) {
        observer.unobserve(carouselRef.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (isMobile) {
          // Mobile: une image à la fois (0 à 5)
          return prev >= allImages.length - 1 ? 0 : prev + 1;
        } else {
          // Desktop: 3 images visibles, défilement d'une à la fois (0 à 3)
          return prev >= allImages.length - 3 ? 0 : prev + 1;
        }
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, allImages.length, isMobile]);

  return (
    <div 
      ref={carouselRef}
      className={`relative max-w-5xl mx-auto mb-12 transition-all duration-1200 ease-out ${
        isVisible 
          ? 'opacity-100 scale-100 translate-y-0' 
          : 'opacity-0 scale-85 translate-y-12'
      }`}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ 
            transform: isMobile 
              ? `translateX(-${currentIndex * 100}%)` 
              : `translateX(-${currentIndex * (100 / 3)}%)`,
          }}
        >
          {allImages.map((image, index) => (
            <div key={index} className={`${isMobile ? 'w-full px-4' : 'w-1/3 px-2'} flex-shrink-0 relative`}>
              <div className="aspect-[3/4] relative overflow-hidden">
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
          if (isMobile) {
            return prev <= 0 ? allImages.length - 1 : prev - 1;
          } else {
            return prev <= 0 ? allImages.length - 3 : prev - 1;
          }
        })}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={() => setCurrentIndex((prev) => {
          if (isMobile) {
            return prev >= allImages.length - 1 ? 0 : prev + 1;
          } else {
            return prev >= allImages.length - 3 ? 0 : prev + 1;
          }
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
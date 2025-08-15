'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Realisations() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const images = [
    { src: '/IMG_4694.PNG', alt: 'Coupe premium 1' },
    { src: '/IMG_4695.PNG', alt: 'Coupe premium 2' },
    { src: '/IMG_4700.PNG', alt: 'Coupe premium 3' },
    { src: '/IMG_4633_new.jpg', alt: 'Coupe premium 4' },
    { src: '/IMG_4702_new.PNG', alt: 'Coupe premium 5' },
    { src: '/IMG_4701_new.jpg', alt: 'Coupe premium 6' },
  ];

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % images.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        nextSlide();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [isAnimating]);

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
            NOS RÉALISATIONS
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
            Découvrez nos coupes d'exception et notre savoir-faire
          </p>

          {/* Ligne décorative inférieure */}
          <div className="flex items-center justify-center mt-8">
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
            <div className="mx-4 w-2 h-2 bg-gold-primary rotate-45"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main carousel */}
          <div className="relative overflow-hidden rounded-lg shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {images.map((image, index) => (
                <div key={index} className="w-full flex-shrink-0 relative">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 80vw"
                      priority={index === 0}
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              disabled={isAnimating}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300 disabled:opacity-50 group"
            >
              <svg 
                className="w-6 h-6 transform group-hover:-translate-x-0.5 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              disabled={isAnimating}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-all duration-300 disabled:opacity-50 group"
            >
              <svg 
                className="w-6 h-6 transform group-hover:translate-x-0.5 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Slide Counter */}
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-white text-sm">
              {currentSlide + 1} / {images.length}
            </div>
          </div>

          {/* Thumbnail Navigation */}
          <div className="flex justify-center mt-6 gap-3">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                disabled={isAnimating}
                className={`relative overflow-hidden rounded-lg transition-all duration-300 ${
                  index === currentSlide
                    ? 'ring-2 ring-gold-primary scale-110 opacity-100'
                    : 'opacity-60 hover:opacity-80 hover:scale-105'
                }`}
              >
                <div className="w-16 h-12 relative">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                  {index === currentSlide && (
                    <div className="absolute inset-0 bg-gold-primary/20" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-6 w-full bg-white/20 rounded-full h-1 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-gold-primary to-gold-secondary transition-all duration-500 ease-out"
              style={{ width: `${((currentSlide + 1) / images.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p
            className="text-gold-primary text-lg mb-6"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 400,
              letterSpacing: '0.02em',
            }}
          >
            Envie d'une coupe sur mesure ?
          </p>
          <button className="luxury-btn luxury-btn-primary group">
            <span className="relative z-10">PRENDRE RENDEZ-VOUS</span>
            <div className="luxury-btn-glow"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Services() {
  // Toutes les images du carousel incluant celles des réalisations
  const allImages = [
    '/IMG_4694.PNG',
    '/IMG_4695.PNG', 
    '/IMG_4702.PNG',
    '/IMG_4700.PNG',
    '/IMG_4701.PNG',
    '/IMG_4633.jpg',
    '/IMG_4633_new.jpg',
    '/IMG_4702_new.PNG',
    '/IMG_4701_new.jpg'
  ];

  return (
    <section
      id="services"
      className="py-20"
      style={{
        background:
          'linear-gradient(135deg, var(--deep-black) 0%, var(--rich-black) 50%, var(--charcoal) 100%)',
        marginTop: '-10px', // Remonte encore plus
      }}
    >
      <div className="container mx-auto px-6">

        {/* Carousel Premium */}
        <ServiceCarousel images={allImages} />

        {/* Bouton CTA simplifié */}
        <div className="text-center mt-10">
          <button
            onClick={() =>
              document
                .getElementById('contact')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
            className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-black font-semibold py-3 px-8 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            PRENDRE RENDEZ-VOUS
          </button>
        </div>
      </div>
    </section>
  );
}

// Composant Carousel Premium Ultra-Smooth
function ServiceCarousel({ images }: { images: string[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Animation d'apparition au scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
        rootMargin: '-50px',
      }
    );

    if (carouselRef.current) {
      observer.observe(carouselRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-play ultra-smooth avec boucle parfaite
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = prev + 1;
        return nextIndex >= images.length ? 0 : nextIndex;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length, isAutoPlaying]);

  // Calcul responsive optimisé pour mobile
  const getVisibleItems = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 480) return 1.2; // Très petit mobile : 1 image + aperçu
    if (window.innerWidth < 640) return 1.5; // Mobile : 1.5 pour voir le suivant
    if (window.innerWidth < 768) return 2.2; // Tablet : 2.2
    if (window.innerWidth < 1024) return 3.2; // Desktop small : 3.2
    return 3.5; // Desktop : 3.5 éléments visibles
  };

  const [visibleItems, setVisibleItems] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      setVisibleItems(getVisibleItems());
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const nextIndex = prev + 1;
      return nextIndex >= images.length ? 0 : nextIndex;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const prevIndex = prev - 1;
      return prevIndex < 0 ? images.length - 1 : prevIndex;
    });
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div
      ref={carouselRef}
      className={`relative mb-12 mx-auto transition-all duration-1000 ease-out ${
        isVisible
          ? 'transform scale-105 opacity-100'
          : 'transform scale-95 opacity-80'
      }`}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      style={{
        filter: isVisible ? 'none' : 'blur(1px)',
        maxWidth: 'min(90vw, 1200px)', // Responsive container
        padding: '0 1rem',
      }}
    >
      {/* Carousel Container Plus Compact */}
      <div className="overflow-hidden">
        <div
          className="flex transition-all duration-1000 ease-in-out"
          style={{
            transform: `translateX(-${(currentIndex * 100) / visibleItems}%)`,
            width: `${(images.length * 100) / visibleItems}%`,
          }}
        >
          {images.map((image, index) => {
            const isActive = index === currentIndex;

            return (
              <div
                key={index}
                className={`flex-shrink-0 transition-all duration-1000 ${
                  isActive
                    ? 'transform scale-105'
                    : 'transform scale-100 opacity-90'
                }`}
                style={{
                  width: `${100 / visibleItems}%`,
                  padding: '0 8px',
                }}
              >
                <div
                  className="group bg-charcoal rounded-2xl overflow-hidden border border-steel-gray hover:border-yellow-600 transition-all duration-500 hover:shadow-2xl"
                  style={{
                    background:
                      'linear-gradient(145deg, var(--charcoal), var(--dark-charcoal))',
                    boxShadow: isActive
                      ? '0 12px 35px rgba(212, 175, 55, 0.2)'
                      : '0 8px 25px rgba(0, 0, 0, 0.3)',
                    transform: isActive ? 'translateY(-5px)' : 'translateY(0)',
                    maxWidth:
                      typeof window !== 'undefined' && window.innerWidth < 640
                        ? '280px'
                        : 'none',
                    margin:
                      typeof window !== 'undefined' && window.innerWidth < 640
                        ? '0 auto'
                        : '0',
                  }}
                >
                  <div
                    className="relative w-full overflow-hidden"
                    style={{
                      aspectRatio: '1/1',
                      borderRadius: '1rem',
                    }}
                  >
                    <Image
                      src={image}
                      alt={`Réalisation Will Cuts ${index + 1}`}
                      fill
                      className="object-cover object-center transition-all duration-700 group-hover:scale-110"
                      sizes="(max-width: 480px) 280px, (max-width: 640px) 90vw, (max-width: 768px) 45vw, (max-width: 1024px) 35vw, 30vw"
                      priority={Math.abs(index - currentIndex) <= 2}
                      style={{
                        objectFit: 'cover',
                        objectPosition: 'center',
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-deep-black/80 hover:bg-yellow-600 text-white hover:text-deep-black p-3 rounded-full transition-all duration-300 z-10 backdrop-blur-sm"
        style={{
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
        }}
      >
        <i className="fas fa-chevron-left text-lg"></i>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-deep-black/80 hover:bg-yellow-600 text-white hover:text-deep-black p-3 rounded-full transition-all duration-300 z-10 backdrop-blur-sm"
        style={{
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
        }}
      >
        <i className="fas fa-chevron-right text-lg"></i>
      </button>

      {/* Dots Indicator pour chaque image */}
      <div className="flex justify-center mt-8 space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              currentIndex === index
                ? 'bg-yellow-600 w-8 shadow-lg'
                : 'bg-steel-gray w-2 hover:bg-yellow-600/50'
            }`}
            style={{
              boxShadow:
                currentIndex === index
                  ? '0 2px 12px rgba(212, 175, 55, 0.6)'
                  : 'none',
            }}
          />
        ))}
      </div>
    </div>
  );
}

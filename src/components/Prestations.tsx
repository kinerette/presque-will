'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

export default function Prestations() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: "SIGNATURE CUT",
      subtitle: "Coupe Signature",
      description: "Transformation complète avec techniques de pointe. Consultation personnalisée, shampoing premium et finition à la cire artisanale.",
      price: "45€",
      duration: "45min",
      image: "/IMG_4694.PNG",
      alt: "Coupe signature Will Cuts",
      features: ["Consultation", "Shampoing", "Coupe", "Styling"]
    },
    {
      title: "BEARD SCULPTING",
      subtitle: "Sculpture de Barbe",
      description: "Art de la barbe avec rasoir traditionnel. Modelage précis, huiles nourrissantes et techniques ancestrales du barbering.",
      price: "35€",
      duration: "30min",
      image: "/IMG_4701_new.jpg",
      alt: "Sculpture de barbe professionnelle",
      features: ["Rasoir traditionnel", "Huiles premium", "Modelage", "Finition"]
    },
    {
      title: "STYLE MASTERY",
      subtitle: "Maîtrise du Style",
      description: "Création d'un look unique avec produits haut de gamme. Conseils styling et techniques pour maintenir votre style au quotidien.",
      price: "40€",
      duration: "35min",
      image: "/IMG_4695.PNG",
      alt: "Styling et création de look",
      features: ["Produits premium", "Conseils style", "Techniques", "Maintenance"]
    }
  ];

  // Animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.service-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                setVisibleCards(prev => {
                  const newVisible = [...prev];
                  newVisible[index] = true;
                  return newVisible;
                });
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="w-full py-16 texture-grain relative overflow-hidden"
    >
      {/* Background avec texture barbershop */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 25% 25%, rgba(212, 175, 55, 0.12) 0%, transparent 40%),
            radial-gradient(circle at 75% 75%, rgba(184, 147, 51, 0.08) 0%, transparent 40%),
            linear-gradient(135deg, var(--deep-black) 0%, var(--rich-black) 30%, var(--charcoal) 70%, var(--wood-dark) 100%)
          `,
        }}
      />

      {/* Grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Grille des services */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card group relative transition-all duration-1000 ease-out ${
                visibleCards[index] 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
            >
              {/* Image uniquement */}
              <div className="relative overflow-hidden rounded-2xl transition-all duration-700 hover:scale-[1.02] group">
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-contain transition-all duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer avec CTA global */}
        <div className="text-center mt-16">
          <div className="mb-6">
            <p
              className="text-white/60 text-lg mb-2"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 300,
              }}
            >
              Prêt pour une transformation ?
            </p>
            <p
              className="text-gold-primary text-sm tracking-[0.2em]"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              PRENEZ RENDEZ-VOUS DÈS MAINTENANT
            </p>
          </div>
          <button className="luxury-btn luxury-btn-primary group text-lg px-8 py-4">
            <span className="relative z-10">CONTACT</span>
            <div className="luxury-btn-glow"></div>
          </button>
        </div>
      </div>
    </section>
  );
}
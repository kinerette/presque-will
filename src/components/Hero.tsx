'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Vidéo autoplay simple
  useEffect(() => {
    if (videoRef.current) {
      const video = videoRef.current;
      video.controls = false;
      video.playsInline = true;
      video.muted = true;
      video.loop = true;
      
      let hasStarted = false;
      
      const startVideo = () => {
        if (!hasStarted && video) {
          video.play().then(() => {
            hasStarted = true;
            document.removeEventListener('touchstart', startVideo);
            document.removeEventListener('touchend', startVideo);
            document.removeEventListener('click', startVideo);
            document.removeEventListener('scroll', startVideo);
            document.removeEventListener('wheel', startVideo);
          }).catch(() => {
            // Still blocked, keep trying
          });
        }
      };
      
      document.addEventListener('touchstart', startVideo, { passive: true });
      document.addEventListener('touchend', startVideo, { passive: true });
      document.addEventListener('click', startVideo);
      document.addEventListener('scroll', startVideo, { passive: true });
      document.addEventListener('wheel', startVideo, { passive: true });
      
      return () => {
        document.removeEventListener('touchstart', startVideo);
        document.removeEventListener('touchend', startVideo);
        document.removeEventListener('click', startVideo);
        document.removeEventListener('scroll', startVideo);
        document.removeEventListener('wheel', startVideo);
      };
    }
  }, []);

  return (
    <section
      id="home"
      className="w-full h-screen flex items-center justify-center overflow-hidden texture-grain relative"
      style={{
        background: `
          radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 70% 80%, rgba(184, 147, 51, 0.08) 0%, transparent 50%),
          linear-gradient(135deg, var(--deep-black) 0%, var(--rich-black) 50%, var(--wood-dark) 100%)
        `
      }}
    >
      {/* VIDÉO DE FOND PERSONNALISÉE */}
      <video 
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        controls={false}
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        style={{
          pointerEvents: 'none',
          outline: 'none',
          border: 'none'
        }}
      >
        <source src="/videos/hero-background.mov" type="video/mp4" />
        <source src="/videos/hero-background.mov" type="video/quicktime" />
      </video>
      
      {/* OVERLAY D'ASSOMBRISSEMENT */}
      <div className="absolute inset-0 bg-black/70 z-10" />
      
      {/* OVERLAY POUR L'ANIMATION - Se révèle pour montrer plus de vidéo */}
      <div 
        className="absolute inset-0 z-15"
        style={{
          background: `
            linear-gradient(180deg, 
              rgba(0, 0, 0, 0.3) 0%,
              rgba(0, 0, 0, 0.4) 30%,
              rgba(0, 0, 0, 0.5) 70%,
              transparent 100%
            )
          `
        }}
      />
      
      {/* CONTENU PRINCIPAL - Z-INDEX élevé pour être au-dessus */}
      <div className="container mx-auto px-6 relative z-20 hero-content">
        <div className="text-center">
          {/* Logo avec animation de "déchirement" - SANS ANIMATION MAINTENANT */}
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl text-white flex justify-center items-center relative"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 900,
                  letterSpacing: '0',
                  textShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
                  lineHeight: 1
                }}>
              {/* WILL - PLUS D'ANIMATION */}
              <span>WILL</span>
              
              <span className="mx-1">&nbsp;</span>
              
              {/* CUTS - PLUS D'ANIMATION */}
              <span>CUTS</span>
            </h1>
            
            {/* BARBERSHOP */}
            <div 
              className="text-sm md:text-base text-white"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 300,
                letterSpacing: '0.8em',
                textShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
                marginTop: '0.5rem'
              }}
            >
              — BARBERSHOP —
            </div>
          </div>
          
          {/* Ligne décorative supérieure */}
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
            <div className="mx-4 w-2 h-2 bg-gold-primary rotate-45"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
          </div>
          
          {/* Message CTA */}
          <p className="text-xl md:text-2xl text-white text-center mb-6"
             style={{
               fontFamily: 'Poppins, sans-serif',
               fontWeight: 400,
               letterSpacing: '0.02em',
               lineHeight: '1.4',
               textShadow: '0 4px 20px rgba(0, 0, 0, 0.8)'
             }}>
            Découvrez nos services d&apos;exception
          </p>
          
          {/* Ligne décorative inférieure */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
            <div className="mx-4 w-2 h-2 bg-gold-primary rotate-45"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
          </div>
          
          {/* Boutons - SYNCHRONISÉS avec WILL/CUTS - Toujours côte à côte */}
          <div className="flex flex-row justify-center items-center gap-2 sm:gap-6 px-2 mb-8">
            {/* Bouton GAUCHE */}
            <button className="luxury-btn luxury-btn-primary group">
              <span className="relative z-10">PRENDRE RENDEZ-VOUS</span>
              <div className="luxury-btn-glow"></div>
            </button>
            
            {/* Bouton DROITE */}
            <button className="luxury-btn luxury-btn-secondary">
              <span className="relative z-10">DÉCOUVRIR NOS SERVICES</span>
            </button>
          </div>
          
          {/* Flèche animée vers le bas */}
          <div className="flex flex-col items-center">
            <div className="text-gold-primary text-xs md:text-sm font-light tracking-widest mb-3"
                 style={{ fontFamily: 'Poppins, sans-serif' }}>
              FAITES DÉFILER
            </div>
            <div className="flex flex-col items-center animate-bounce">
              <div className="w-px h-8 bg-gradient-to-b from-gold-primary to-transparent mb-1"></div>
              <div className="text-gold-primary text-xl">
                <i className="fas fa-chevron-down"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
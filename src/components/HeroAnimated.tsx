'use client';

import { useEffect, useRef, useState } from 'react';

export default function HeroAnimated() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const willRef = useRef<HTMLSpanElement>(null);
  const cutsRef = useRef<HTMLSpanElement>(null);
  const barbershopRef = useRef<HTMLDivElement>(null);
  const btnLeftRef = useRef<HTMLButtonElement>(null);
  const btnRightRef = useRef<HTMLButtonElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const videoOverlayRef = useRef<HTMLDivElement>(null);
  
  const [animationProgress, setAnimationProgress] = useState(0);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [scrollAccumulated, setScrollAccumulated] = useState(0);
  const [typewriterText, setTypewriterText] = useState('');

  // Vidéo autoplay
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

  // Gestion du scroll bidirectionnel pour l'animation
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Vérifier si on est dans la section hero
      const heroSection = containerRef.current;
      if (!heroSection) return;
      
      const rect = heroSection.getBoundingClientRect();
      const isAtTopOfHero = window.scrollY === 0 && rect.top >= 0;
      
      if (!animationComplete) {
        e.preventDefault();
        
        // Gérer le scroll vers le bas (progression) et vers le haut (régression)
        const scrollDirection = e.deltaY > 0 ? 1 : -1;
        const scrollAmount = Math.abs(e.deltaY);
        
        const newScroll = Math.max(0, scrollAccumulated + (scrollDirection * scrollAmount));
        setScrollAccumulated(newScroll);
        
        // L'animation complète nécessite 1200px de scroll accumulé
        const progress = Math.min(1, newScroll / 1200);
        setAnimationProgress(progress);
        
        // Animation terminée à 100%
        if (progress >= 1) {
          setAnimationComplete(true);
        }
      } else if (animationComplete && e.deltaY < 0 && isAtTopOfHero) {
        // Seulement si on est TOUT EN HAUT de la page ET qu'on scroll vers le haut
        e.preventDefault();
        setAnimationComplete(false);
        const newScroll = Math.max(0, scrollAccumulated - Math.abs(e.deltaY));
        setScrollAccumulated(newScroll);
        setAnimationProgress(newScroll / 1200);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!animationComplete && (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ')) {
        e.preventDefault();
        
        const newScroll = scrollAccumulated + 100;
        setScrollAccumulated(newScroll);
        
        const progress = Math.min(1, newScroll / 1200);
        setAnimationProgress(progress);
        
        if (progress >= 1) {
          setAnimationComplete(true);
        }
      } else if (!animationComplete && (e.key === 'ArrowUp' || e.key === 'PageUp')) {
        e.preventDefault();
        
        const newScroll = Math.max(0, scrollAccumulated - 100);
        setScrollAccumulated(newScroll);
        
        const progress = Math.min(1, newScroll / 1200);
        setAnimationProgress(progress);
      }
    };

    // Toujours écouter les événements wheel pour permettre le retour en arrière
    document.addEventListener('wheel', handleWheel, { passive: false });
    document.addEventListener('keydown', handleKeyDown);
    
    // Bloquer le scroll du body uniquement si l'animation n'est pas terminée
    if (!animationComplete) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.removeEventListener('wheel', handleWheel);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [animationComplete, scrollAccumulated]);

  // Effet synchronisé pour "FAITES DÉFILER" (plus de machine à écrire)
  useEffect(() => {
    const targetText = "FAITES DÉFILER";
    const scrollTextProgress = Math.max(0, Math.min(1, (animationProgress - 0.2) / 0.4));
    if (scrollTextProgress > 0) {
      setTypewriterText(targetText);
    } else {
      setTypewriterText('');
    }
  }, [animationProgress]);

  // Appliquer les transformations basées sur animationProgress
  useEffect(() => {
    if (!willRef.current || !cutsRef.current || !barbershopRef.current || 
        !btnLeftRef.current || !btnRightRef.current || !ctaRef.current || 
        !videoOverlayRef.current) return;

    // Phase 1 (0-0.5): WILL et CUTS se séparent avec les boutons + BARBERSHOP disparaît rapidement
    const phase1Progress = Math.min(1, animationProgress / 0.5);
    const separation = phase1Progress * 350; // 350px de séparation max
    
    willRef.current.style.transform = `translateX(-${separation}px)`;
    cutsRef.current.style.transform = `translateX(${separation}px)`;
    btnLeftRef.current.style.transform = `translateX(-${separation}px)`;
    btnRightRef.current.style.transform = `translateX(${separation}px)`;

    // BARBERSHOP disparaît rapidement dès le début
    const barbershopProgress = Math.max(0, Math.min(1, animationProgress / 0.3));
    barbershopRef.current.style.opacity = (1 - barbershopProgress).toString();

    // Phase 2 (0.2-0.6): CTA apparaît
    const phase2Progress = Math.max(0, Math.min(1, (animationProgress - 0.2) / 0.4));
    ctaRef.current.style.opacity = phase2Progress.toString();
    ctaRef.current.style.transform = `scale(${0.9 + (phase2Progress * 0.1)})`;

    // Phase 3 (0.7-1): Vidéo se révèle (overlay disparaît)
    const phase3Progress = Math.max(0, Math.min(1, (animationProgress - 0.7) / 0.3));
    videoOverlayRef.current.style.opacity = (0.7 - (phase3Progress * 0.7)).toString();
    
  }, [animationProgress]);

  return (
    <section
      ref={containerRef}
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
      {/* VIDÉO DE FOND */}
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
      
      {/* OVERLAY VIDÉO PROGRESSIF */}
      <div 
        ref={videoOverlayRef}
        className="absolute inset-0 z-15"
        style={{
          background: `
            linear-gradient(180deg, 
              rgba(0, 0, 0, 0.4) 0%,
              rgba(0, 0, 0, 0.5) 30%,
              rgba(0, 0, 0, 0.6) 70%,
              rgba(0, 0, 0, 0.3) 100%
            )
          `,
          transition: 'opacity 0.6s ease-out',
          opacity: 0.7
        }}
      />
      
      {/* CONTENU PRINCIPAL */}
      <div className="container mx-auto px-6 relative z-20">
        <div className="text-center">
          {/* Logo principal avec animation de séparation */}
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl text-white flex justify-center items-center relative"
                style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 900,
                  letterSpacing: '0',
                  textShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
                  lineHeight: 1
                }}>
              {/* WILL - Se déplace vers la gauche */}
              <span 
                ref={willRef}
                style={{ 
                  transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  transformOrigin: 'center'
                }}
              >
                WILL
              </span>
              
              <span className="mx-1">&nbsp;</span>
              
              {/* CUTS - Se déplace vers la droite */}
              <span 
                ref={cutsRef}
                style={{ 
                  transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  transformOrigin: 'center'
                }}
              >
                CUTS
              </span>
            </h1>
            
            {/* BARBERSHOP - Disparaît progressivement */}
            <div 
              ref={barbershopRef}
              className="text-sm md:text-base text-white"
              style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 300,
                letterSpacing: '0.8em',
                textShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
                marginTop: '0.5rem',
                transition: 'opacity 0.8s ease-out'
              }}
            >
              — BARBERSHOP —
            </div>
          </div>
          
          {/* Boutons qui suivent WILL et CUTS */}
          <div className="flex flex-row justify-center items-center gap-2 sm:gap-6 px-2 mb-8">
            {/* Bouton GAUCHE - Suit WILL */}
            <button 
              ref={btnLeftRef}
              onClick={(e) => {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="luxury-btn luxury-btn-primary group"
              style={{ 
                transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                transformOrigin: 'center'
              }}
            >
              <span className="relative z-10">PRENDRE RENDEZ-VOUS</span>
              <div className="luxury-btn-glow"></div>
            </button>
            
            {/* Bouton DROITE - Suit CUTS */}
            <button 
              ref={btnRightRef}
              onClick={(e) => {
                e.preventDefault();
                const servicesSection = document.getElementById('services');
                if (servicesSection) {
                  servicesSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="luxury-btn luxury-btn-secondary"
              style={{ 
                transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                transformOrigin: 'center'
              }}
            >
              <span className="relative z-10">DÉCOUVRIR NOS SERVICES</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* CTA qui apparaît après la séparation */}
      <div 
        ref={ctaRef}
        className="absolute inset-0 flex flex-col items-center justify-center z-25"
        style={{ 
          opacity: 0,
          transition: 'opacity 1s ease-out, transform 1s ease-out'
        }}
      >
        <div className="text-center">
          {/* Ligne décorative supérieure */}
          <div className="flex items-center justify-center mb-6">
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
            <div className="mx-4 w-2 h-2 bg-gold-primary rotate-45"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
          </div>
          
          {/* Message CTA avec animation "vers nous" */}
          <div className="mb-6">
            <p className="text-xl md:text-2xl text-white text-center"
               style={{
                 fontFamily: 'Poppins, sans-serif',
                 fontWeight: 400,
                 letterSpacing: '0.02em',
                 lineHeight: '1.4',
                 textShadow: '0 4px 20px rgba(0, 0, 0, 0.8)',
                 opacity: Math.max(0, Math.min(1, (animationProgress - 0.2) / 0.4)),
                 transform: `scale(${0.8 + (Math.max(0, Math.min(1, (animationProgress - 0.2) / 0.4)) * 0.2)})`,
                 transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
               }}>
              Découvrez nos services d&apos;exception
            </p>
          </div>
          
          {/* Ligne décorative inférieure */}
          <div className="flex items-center justify-center mb-8">
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
            <div className="mx-4 w-2 h-2 bg-gold-primary rotate-45"></div>
            <div className="h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent w-32 md:w-48"></div>
          </div>
          
          {/* Flèche animée vers le bas */}
          <div className="flex flex-col items-center">
            <div className="text-gold-primary text-xs md:text-sm font-light tracking-widest mb-3 min-h-[20px]"
                 style={{ 
                   fontFamily: 'Poppins, sans-serif',
                   minWidth: '140px',
                   opacity: Math.max(0, Math.min(1, (animationProgress - 0.2) / 0.4)),
                   transform: `scale(${0.8 + (Math.max(0, Math.min(1, (animationProgress - 0.2) / 0.4)) * 0.2)})`,
                   transition: 'opacity 0.8s ease-out, transform 0.8s ease-out'
                 }}>
                {typewriterText}
            </div>
            <div className="flex flex-col items-center animate-bounce">
              <div className="w-px h-8 bg-gradient-to-b from-gold-primary to-transparent mb-1"></div>
              <div className="text-gold-primary text-xl">
                ↓
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Transition dégradé vers la section suivante */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 z-30"
        style={{
          background: `linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.3) 50%, #000000 100%)`
        }}
      />
      
    </section>
  );
}
'use client';

import { useState, useEffect } from 'react';

interface SiteLoaderProps {
  onLoadComplete: () => void;
}

export default function SiteLoader({ onLoadComplete }: SiteLoaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Force scroll to top and disable scrolling during loading
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    let resourcesLoaded = false;
    let gsapReady = false;
    let fontsLoaded = false;

    // Check if all critical resources are loaded
    const checkResourcesLoaded = () => {
      if (document.readyState === 'complete') {
        resourcesLoaded = true;
        checkAllReady();
      }
    };

    // Check if fonts are loaded
    const checkFontsLoaded = () => {
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          fontsLoaded = true;
          checkAllReady();
        });
      } else {
        // Fallback for older browsers
        setTimeout(() => {
          fontsLoaded = true;
          checkAllReady();
        }, 1000);
      }
    };

    // Check if GSAP is ready
    const checkGSAPReady = () => {
      // Wait for GSAP and ScrollTrigger to be fully initialized
      setTimeout(() => {
        gsapReady = true;
        checkAllReady();
      }, 800);
    };

    const checkAllReady = () => {
      if (resourcesLoaded && gsapReady && fontsLoaded) {
        // Add a small delay to ensure everything is truly ready
        setTimeout(() => {
          // Re-enable scrolling and ensure we're at top
          window.scrollTo(0, 0);
          document.body.style.overflow = 'auto';
          document.documentElement.style.overflow = 'auto';

          setFadeOut(true);
          setTimeout(() => {
            setIsVisible(false);
            onLoadComplete();
          }, 600); // Match CSS transition duration
        }, 300);
      }
    };

    // Start all checks
    if (document.readyState === 'complete') {
      resourcesLoaded = true;
    } else {
      window.addEventListener('load', checkResourcesLoaded);
    }

    checkFontsLoaded();
    checkGSAPReady();
    checkAllReady(); // Initial check

    return () => {
      window.removeEventListener('load', checkResourcesLoaded);
      // Clean up: re-enable scrolling if component unmounts
      document.body.style.overflow = 'auto';
      document.documentElement.style.overflow = 'auto';
    };
  }, [onLoadComplete]);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-deep-black flex items-center justify-center transition-opacity duration-600 ease-out ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
      style={{
        background: `
          radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.05) 0%, transparent 50%),
          radial-gradient(circle at 70% 80%, rgba(184, 147, 51, 0.03) 0%, transparent 50%),
          linear-gradient(135deg, var(--deep-black) 0%, var(--rich-black) 50%, var(--wood-dark) 100%)
        `,
      }}
    >
      <div className="text-center">
        {/* Logo Will Cuts - Style exact comme le vrai */}
        <div className="animate-pulse">
          <h1
            className="text-5xl md:text-7xl text-white flex flex-col items-center"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 900,
              letterSpacing: '0',
              textShadow: '0 0 30px rgba(212, 175, 55, 0.3)',
              lineHeight: 1,
            }}
          >
            <span>WILL CUTS</span>
          </h1>

          <div
            className="text-sm text-white mt-2"
            style={{
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 300,
              letterSpacing: '0.8em',
              textShadow: '0 0 20px rgba(255, 255, 255, 0.1)',
            }}
          >
            — BARBERSHOP —
          </div>
        </div>

        {/* Loading indicator - Barber Pole GIF */}
        <div className="mt-6 flex justify-center">
          <div className="w-16 h-16">
            <img 
              src="/videos/barber-pole.gif" 
              alt="Loading..." 
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

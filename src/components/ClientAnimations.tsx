'use client';

import { useEffect } from 'react';

export default function ClientAnimations() {
  useEffect(() => {
    // Delay to ensure DOM is fully loaded
    const initAnimations = () => {
      // Simple animation on scroll with better performance
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-fadeIn');
              observer.unobserve(entry.target); // Stop observing once animated
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px', // Trigger animation earlier
        }
      );

      const cards = document.querySelectorAll('.service-card, .gallery-item');
      cards.forEach((card) => {
        observer.observe(card);
      });

      return () => {
        observer.disconnect();
      };
    };

    // Wait for fonts and critical resources to load
    if (document.readyState === 'complete') {
      initAnimations();
    } else {
      window.addEventListener('load', initAnimations);
      return () => window.removeEventListener('load', initAnimations);
    }
  }, []);

  return null;
}

'use client';

import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false); // Fermer le menu mobile
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      // Attendre un petit délai pour éviter les conflits avec l'animation du héros
      setTimeout(() => {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  };

  const handleRdvClick = () => {
    const contactElement = document.querySelector('#contact');
    if (contactElement) {
      setTimeout(() => {
        contactElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 100);
    }
  };

  return (
    <header className="fixed w-full z-50 bg-black bg-opacity-90 py-4 border-b border-gray-800">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="logo-container">
          <div className="logo">WILL CUTS</div>
          <div className="logo-sub">BARBERSHOP</div>
        </div>

        <nav className="hidden md:flex space-x-8">
          <a
            href="#home"
            onClick={(e) => handleSmoothScroll(e, '#home')}
            className="nav-link text-white hover:text-yellow-600 transition"
          >
            Accueil
          </a>
          <a
            href="#realisations"
            onClick={(e) => handleSmoothScroll(e, 'section:nth-of-type(2)')}
            className="nav-link text-white hover:text-yellow-600 transition"
          >
            Réalisations
          </a>
          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            className="nav-link text-white hover:text-yellow-600 transition"
          >
            Contact
          </a>
          <a
            href="#instagram"
            onClick={(e) => handleSmoothScroll(e, 'section:nth-of-type(4)')}
            className="nav-link text-white hover:text-yellow-600 transition"
          >
            Instagram
          </a>
          <a
            href="#about"
            onClick={(e) => handleSmoothScroll(e, '#about')}
            className="nav-link text-white hover:text-yellow-600 transition"
          >
            À Propos
          </a>
        </nav>

        <button 
          onClick={handleRdvClick}
          className="btn-gold bg-yellow-700 text-white px-6 py-2 rounded-sm font-medium hover:bg-yellow-600 transition"
        >
          PRENDRE RDV
        </button>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black bg-opacity-95 py-4">
          <nav className="container mx-auto px-6 flex flex-col space-y-4">
            <a
              href="#home"
              onClick={(e) => handleSmoothScroll(e, '#home')}
              className="nav-link text-white hover:text-yellow-600 transition"
            >
              Accueil
            </a>
            <a
              href="#realisations"
              onClick={(e) => handleSmoothScroll(e, 'section:nth-of-type(2)')}
              className="nav-link text-white hover:text-yellow-600 transition"
            >
              Réalisations
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              className="nav-link text-white hover:text-yellow-600 transition"
            >
              Contact
            </a>
            <a
              href="#instagram"
              onClick={(e) => handleSmoothScroll(e, 'section:nth-of-type(4)')}
              className="nav-link text-white hover:text-yellow-600 transition"
            >
              Instagram
            </a>
            <a
              href="#about"
              onClick={(e) => handleSmoothScroll(e, '#about')}
              className="nav-link text-white hover:text-yellow-600 transition"
            >
              À Propos
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
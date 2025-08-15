'use client';

import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "Qu'est-ce qui rend l'expérience Will Cuts unique ?",
      answer: "Chez nous, tout commence par l'écoute. Je ne me contente pas de couper, j'analyse la forme de votre visage et discute avec vous pour créer une coupe ou une barbe qui vous ressemble vraiment. C'est ce service de visagiste personnalisé, dans une ambiance décontractée mais professionnelle, qui fait notre réputation au Grand-Saconnex."
    },
    {
      question: "Comment puis-je prendre rendez-vous ?",
      answer: "Le plus simple est de passer par notre système de réservation en ligne, accessible 24/7 en cliquant sur \"Prendre RDV\". Pour toute demande particulière, n'hésitez pas à m'appeler directement. Je ferai de mon mieux pour vous arranger."
    },
    {
      question: "Vous occupez-vous de tous les types de barbes ?",
      answer: "Absolument. De la barbe de trois jours à la barbe plus longue et fournie, mon expertise couvre tout. Qu'il s'agisse de tracer des contours nets, de sculpter une forme ou d'appliquer un soin nourrissant, votre barbe est entre de bonnes mains."
    }
  ];

  return (
    <section className="w-full py-20 bg-black">

      <div className="container mx-auto px-6 relative z-10">
        {/* Titre */}
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-2xl text-white mb-2 font-normal">
            Vos Questions, Nos Réponses : Tout sur votre Barbier au Grand-Saconnex
          </h2>
        </div>

        {/* FAQ simple */}
        <div className="max-w-3xl mx-auto">
          {faqData.map((item, index) => (
            <div key={index} className="mb-6">
              {/* Question - Bouton simple */}
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full text-left focus:outline-none group"
              >
                <h3 className="text-base text-white hover:text-gray-300 transition-colors duration-200 font-normal border-b border-gray-600 pb-2 mb-3">
                  {item.question}
                </h3>
              </button>

              {/* Réponse - Simple */}
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-sm text-gray-400 leading-relaxed mb-4 font-normal">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
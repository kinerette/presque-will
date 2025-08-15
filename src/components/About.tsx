import Image from 'next/image';

export default function About() {
  return (
    <section
      id="about"
      className="py-20"
      style={{ background: 'linear-gradient(to bottom, #111111, #000000)' }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
          <span className="border-b-2 border-yellow-600 pb-2">
            À PROPOS DE NOUS
          </span>
        </h2>

        <div className="flex flex-col md:flex-row items-center about-section">
          <div className="w-full md:w-1/2 about-image mb-10 md:mb-0 md:pr-10">
            <div
              className="relative overflow-hidden rounded-sm"
              style={{ paddingBottom: '100%' }}
            >
              <Image
                src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
                alt="Barber"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="w-full md:w-1/2 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-6 text-yellow-600">
              WILLIAM, VOTRE BARBIER
            </h3>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              &ldquo;La passion du métier, le souci du détail. Votre style est
              ma signature.&rdquo;
            </p>
            <p className="text-gray-400 mb-8">
              Avec plus de 15 ans d&apos;expérience dans l&apos;art de la
              barberie, William a perfectionné son savoir-faire à travers
              l&apos;Europe avant d&apos;établir son propre salon. Chaque coupe
              est une œuvre d&apos;art, chaque rasage un rituel de précision.
            </p>
            <button className="btn-gold bg-yellow-700 text-white px-8 py-3 rounded-sm font-medium">
              DÉCOUVRIR MON PARCOURS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

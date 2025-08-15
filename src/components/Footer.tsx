export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      {/* Original footer content */}
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="logo-container mb-6 md:mb-0">
            <div className="logo">WILL CUTS</div>
            <div className="logo-sub">BARBERSHOP</div>
          </div>

          <div className="flex space-x-6 mb-6 md:mb-0">
            <a
              href="#"
              className="social-icon text-gray-400 hover:text-yellow-600 text-xl"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="#"
              className="social-icon text-gray-400 hover:text-yellow-600 text-xl"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="#"
              className="social-icon text-gray-400 hover:text-yellow-600 text-xl"
            >
              <i className="fab fa-twitter"></i>
            </a>
          </div>

          <div className="text-gray-500 text-sm">
            &copy; 2023 WILL CUTS BARBERSHOP. Tous droits réservés.
          </div>
        </div>
      </div>

      {/* Full width map section moved to bottom */}
      <div className="w-full h-[380px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22078.13146877048!2d6.114388946087633!3d46.234989318479734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c659102cf6677%3A0xec5c6561380cb827!2sWill%20Cuts%20Barbershop%20%E2%80%93%20Coupe%20%26%20Barbe%20%C3%A0%20Gen%C3%A8ve!5e0!3m2!1sfr!2sch!4v1755120733687!5m2!1sfr!2sch"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="text-center py-4 bg-black">
        <a
          href="https://maps.app.goo.gl/KFEJiP52j2xiA5tc6"
          target="_blank"
          rel="noopener"
          className="text-sm text-gray-400 hover:text-yellow-600"
        >
          Ouvrir dans Google Maps
        </a>
      </div>
    </footer>
  );
}

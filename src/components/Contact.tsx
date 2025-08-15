'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Fonction de réservation à implémenter');
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
          <span className="border-b-2 border-yellow-600 pb-2">
            PRENEZ RENDEZ-VOUS
          </span>
        </h2>

        <div className="flex flex-col lg:flex-row bg-medium-gray rounded-sm overflow-hidden">
          {/* Booking Widget */}
          <div className="w-full lg:w-1/2 p-10">
            <h3 className="text-2xl font-bold mb-6 text-yellow-600">
              RÉSERVER EN LIGNE
            </h3>
            <p className="text-gray-400 mb-8">
              Sélectionnez votre service, la date et l&apos;heure qui vous
              conviennent. Nous vous confirmerons votre rendez-vous par email.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2">Service</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white p-3 rounded-sm focus:border-yellow-600 focus:outline-none"
                >
                  <option value="">Sélectionnez un service</option>
                  <option value="coupe-classique">Coupe Classique - 35€</option>
                  <option value="rasage-royal">Rasage Royal - 45€</option>
                  <option value="barbe-sculptee">Barbe Sculptée - 30€</option>
                  <option value="coupe-enfant">Coupe Enfant - 25€</option>
                  <option value="soin-complet">Soin Complet - 65€</option>
                  <option value="prestige-package">
                    Prestige Package - 90€
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white p-3 rounded-sm focus:border-yellow-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Heure</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white p-3 rounded-sm focus:border-yellow-600 focus:outline-none"
                >
                  <option value="">Sélectionnez une heure</option>
                  <option value="09:00">09:00</option>
                  <option value="10:00">10:00</option>
                  <option value="11:00">11:00</option>
                  <option value="12:00">12:00</option>
                  <option value="14:00">14:00</option>
                  <option value="15:00">15:00</option>
                  <option value="16:00">16:00</option>
                  <option value="17:00">17:00</option>
                </select>
              </div>

              <button
                type="submit"
                className="btn-gold bg-yellow-700 text-white px-8 py-3 rounded-sm font-medium w-full mt-6"
              >
                CONFIRMER LE RDV
              </button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="w-full lg:w-1/2 bg-gray-800 p-10">
            <h3 className="text-2xl font-bold mb-6 text-yellow-600">
              NOUS TROUVER
            </h3>

            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <i className="fas fa-map-marker-alt text-yellow-600 mt-1 mr-4"></i>
                <p className="text-gray-400">123 Rue du Barbier, 75000 Paris</p>
              </div>

              <div className="flex items-start">
                <i className="fas fa-phone-alt text-yellow-600 mt-1 mr-4"></i>
                <p className="text-gray-400">01 23 45 67 89</p>
              </div>

              <div className="flex items-start">
                <i className="fas fa-envelope text-yellow-600 mt-1 mr-4"></i>
                <p className="text-gray-400">contact@willcuts-barbershop.com</p>
              </div>

              <div className="flex items-start">
                <i className="fas fa-clock text-yellow-600 mt-1 mr-4"></i>
                <div>
                  <p className="text-gray-400">Lundi - Vendredi: 9h - 19h</p>
                  <p className="text-gray-400">Samedi: 9h - 17h</p>
                  <p className="text-gray-400">Dimanche: Fermé</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 bg-gray-900 rounded-sm flex items-center justify-center">
              <div className="text-center">
                <i className="fas fa-map-marked-alt text-4xl text-yellow-600 mb-2"></i>
                <p className="text-gray-400">Google Maps Integration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

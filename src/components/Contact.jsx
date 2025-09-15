import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Reserva tu cita</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">¿Lista para unas uñas preciosas? Rellena el siguiente formulario para solicitar una reserva o hacer cualquier pregunta.</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <form className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Nombre</label>
                <input type="text" id="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition" placeholder="Tu Nombre" />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Correo Electrónico</label>
                <input type="email" id="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition" placeholder="tu.email@ejemplo.com" />
              </div>
            </div>
            <div className="mb-6">
              <label htmlFor="service" className="block text-gray-700 font-semibold mb-2">Servicio de Interés</label>
              <select id="service" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition bg-white">
                <option>Manicura Clásica</option>
                <option>Gel y Shellac</option>
                <option>Nail Art Personalizado</option>
                <option>Pedicura</option>
                <option>Otro</option>
              </select>
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Mensaje</label>
              <textarea id="message" rows="5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition" placeholder="Cuéntanos sobre tu diseño deseado, fecha preferida o cualquier pregunta..."></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="bg-pink-500 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                Enviar Solicitud
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
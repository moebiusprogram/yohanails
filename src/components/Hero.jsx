import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full min-h-[60vh] md:min-h-screen flex items-center justify-center text-center bg-cover bg-center"
      style={{ backgroundImage: "url('/images/fondo_nails.jpg')" }}>
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative z-10 p-6 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 animate-fade-in-up">
          Arte en la punta de tus dedos
        </h1>
        <p
          className="text-lg md:text-xl text-gray-200 mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}>
          Experimenta diseños de uñas a medida que reflejan tu estilo único. En
          YohaNails, convertimos tus sueños de uñas en realidad.
        </p>
        <a
          href="#services"
          className="bg-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-pink-600 transition-all duration-300 transform hover:scale-110 shadow-lg animate-fade-in-up"
          style={{ animationDelay: "1s" }}>
          Explora Nuestros Servicios
        </a>
      </div>
    </section>
  );
};

export default Hero;

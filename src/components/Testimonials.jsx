import React from 'react';

const TestimonialCard = ({ quote, author, role }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg">
    <p className="text-gray-600 italic mb-6">"{quote}"</p>
    <div className="flex items-center">
      <div className="w-12 h-12 rounded-full bg-pink-500 flex items-center justify-center text-white font-bold text-xl mr-4">
        {author.charAt(0)}
      </div>
      <div>
        <p className="font-bold text-gray-800">{author}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  </div>
);

const Testimonials = () => {
  const testimonialsData = [
    {
      quote: "¡YohaNails es mi salón de confianza! La atención al detalle es increíble y siempre salgo sintiéndome glamorosa. ¡Muy recomendado!",
      author: 'Jessica M.',
      role: 'Cliente Leal'
    },
    {
      quote: "Llegué con un diseño específico en mente y la artista lo hizo realidad a la perfección. El mejor nail art que he tenido.",
      author: 'Samantha B.',
      role: 'Cliente por primera vez'
    },
    {
      quote: "Una experiencia verdaderamente relajante y profesional de principio a fin. Mis uñas nunca se han visto mejor o más saludables. ¡Gracias!",
      author: 'Emily R.',
      role: 'Cliente Habitual'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Lo que dicen nuestros clientes</h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">Estamos orgullosos de tener clientes felices. Esto es lo que piensan de nosotros.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
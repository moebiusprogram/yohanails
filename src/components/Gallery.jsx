import React from "react";

const GalleryImage = ({ src, alt }) => (
  <div className="overflow-hidden rounded-lg shadow-lg group">
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
    />
  </div>
);

const Gallery = () => {
  const images = [
    {
      src: "/images/gallery/uaas-17-mePbJ6RL4McqbRgL.avif",
      alt: "Diseño de uñas rosa elegante",
    },
    {
      src: "/images/gallery/uaas-16-m2WaE2ZqPrHOP1Bp.avif",
      alt: "Nail art oscuro y temperamental",
    },
    {
      src: "/images/gallery/uaas-15-YZ9xjORxg0czp187.avif",
      alt: "Diseño de uñas minimalista",
    },
    {
      src: "/images/gallery/uaas-14-AQEDZ2geojHMQkQz.avif",
      alt: "Nail art abstracto y colorido",
    },
    {
      src: "/images/gallery/uaas-13-mp8qJ2RW1QHpz03a.avif ",
      alt: "Manicura francesa clásica",
    },
    {
      src: "/images/gallery/uaas-12-m7V5beabQvHM3peX.avif",
      alt: "Uñas de fiesta con purpurina",
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Nuestro Trabajo
          </h2>
          <p className="text-lg text-gray-600 mt-4 max-w-2xl mx-auto">
            Un vistazo al arte y la creatividad que aportamos a cada cliente.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <GalleryImage key={index} src={image.src} alt={image.alt} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;

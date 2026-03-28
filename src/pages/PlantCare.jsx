import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Droplets, Thermometer, Wind, Leaf, Scissors } from 'lucide-react';

const PlantCare = () => {
  const careTips = [
    {
      icon: <Sun size={32} className="text-sage" />,
      title: "Iluminación Perfecta",
      content: "La mayoría de nuestras plantas prefieren luz brillante indirecta. Evita el sol directo que puede quemar sus delicadas hojas."
    },
    {
      icon: <Droplets size={32} className="text-sage" />,
      title: "Riego Consciente",
      content: "Más plantas mueren por exceso de agua que por falta. Toca la tierra; si los primeros 2-3 cm están secos, es hora de regar."
    },
    {
      icon: <Thermometer size={32} className="text-sage" />,
      title: "Temperatura Ideal",
      content: "Mantén tus plantas entre 18°C y 24°C. Evita corrientes de aire frío o calor extremo de calefactores."
    },
    {
      icon: <Wind size={32} className="text-sage" />,
      title: "Humedad Ambiental",
      content: "Las plantas tropicales aman la humedad. Rocía sus hojas o usa un humidificador cercano durante los meses secos."
    },
    {
      icon: <Scissors size={32} className="text-sage" />,
      title: "Poda y Mantenimiento",
      content: "Retira las hojas secas para redirigir la energía de la planta a nuevos brotes. Limpia el polvo de las hojas para que puedan respirar."
    },
    {
      icon: <Leaf size={32} className="text-sage" />,
      title: "Nutrición Estacional",
      content: "Fertiliza mensualmente durante la primavera y el verano, y deja que tu planta descanse durante el invierno."
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-cream min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden mb-24">
        <img 
          src="/plant_care_ritual_hero_1774470197716.png" 
          alt="Ritual de cuidado de plantas" 
          className="absolute inset-0 w-full h-full object-cover scale-110 brightness-75 grayscale-[10%]"
        />
        <div className="absolute inset-0 bg-dark/20 backdrop-blur-[2px]" />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl md:text-8xl font-display text-cream font-medium tracking-tighter"
          >
            Guía de <br /> <span className="italic">Botanistas</span>
          </motion.h1>
          <p className="text-cream/90 font-sans mt-6 uppercase tracking-[0.4em] text-xs font-bold">
            Aprende a amar y cuidar a tus compañeras verdes
          </p>
        </div>
      </section>

      {/* Intro Text */}
      <div className="container mx-auto px-6 mb-32">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-display text-dark mb-6">El arte de cultivar vida</h2>
          <p className="text-muted font-sans leading-relaxed text-lg italic">
            "Cuidar una planta es un acto de presencia. Es aprender a observar los pequeños cambios y responder con paciencia. Aquí te compartimos los secretos del cuidado profesional para que tu selva interior prospere."
          </p>
        </div>
      </div>

      {/* Care Grid */}
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-32">
        {careTips.map((tip, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="bg-sand/20 p-8 border border-sand hover:border-terracotta/30 transition-all duration-500"
          >
            <div className="mb-6 opacity-80">{tip.icon}</div>
            <h3 className="text-2xl font-display text-dark mb-4">{tip.title}</h3>
            <p className="text-muted font-sans text-sm leading-relaxed">
              {tip.content}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Special Offer / CTA */}
      <section className="container mx-auto px-6">
        <div className="bg-dark p-12 md:p-24 relative overflow-hidden text-center flex flex-col items-center">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-display text-cream mb-8">¿Aún tienes dudas?</h2>
            <p className="text-cream/60 font-sans mb-12">Nuestros expertos botanistas están listos para ayudarte con cualquier consulta específica sobre tus plantas.</p>
            <button className="bg-terracotta text-cream px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-cream hover:text-dark transition-all duration-500 shadow-xl">
              Contáctanos ahora
            </button>
          </div>
          {/* Decorative Leaf */}
          <Leaf className="absolute -bottom-10 -right-10 text-cream opacity-5 size-64 rotate-12" />
        </div>
      </section>
    </div>
  );
};

export default PlantCare;

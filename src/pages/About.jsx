import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Zap, Globe } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 pb-16 bg-cream min-h-screen">
      {/* Intro Hero Section */}
      <section className="container mx-auto px-6 mb-32 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-terracotta text-sm font-sans font-bold uppercase tracking-[0.4em] mb-4"
          >
            Nuestra Historia
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-display text-dark mb-8 leading-tight tracking-tight"
          >
            Cultivando <br /> <span className="italic font-light">Elegancia</span>
          </motion.h1>
          <p className="text-muted font-sans text-lg mb-12 leading-relaxed italic">
            "Aura Plants nació de la creencia de que cada hogar merece un aura de vida. No somos solo una tienda de plantas; somos curadores de naturaleza para espacios modernos."
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="border-t border-sand pt-6">
              <span className="text-3xl font-display text-dark">2020</span>
              <p className="text-muted text-xs uppercase tracking-widest font-bold mt-2">Fundación</p>
            </div>
            <div className="border-t border-sand pt-6">
              <span className="text-3xl font-display text-dark">50k+</span>
              <p className="text-muted text-xs uppercase tracking-widest font-bold mt-2">Hogares Verdes</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <img 
            src="/aura_plants_founders_minimalist_1774470266011.png" 
            alt="Fundadores de Aura Plants" 
            className="w-full h-auto grayscale-[30%]"
          />
          <div className="absolute -bottom-10 -left-10 bg-dark p-8 hidden lg:block max-w-xs shadow-2xl">
            <p className="text-cream text-sm italic">
              "Buscamos la perfección en cada hoja, la armonía en cada maceta."
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-dark py-32 text-center text-cream">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display mb-20 px-4">Filosofía Aura</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
            {[
              { icon: <Sparkles />, title: "Calidad Eximia", desc: "Seleccionamos cada ejemplar a mano para asegurar su vigor y belleza." },
              { icon: <Heart />, title: "Amor Botánico", desc: "Tratamos cada planta con el respeto y cuidado que un ser vivo merece." },
              { icon: <Zap />, title: "Diseño Moderno", desc: "Nuestras plantas están pensadas para complementar interiores contemporáneos." },
              { icon: <Globe />, title: "Sostenibilidad", desc: "Comprometidos con prácticas responsables para el planeta." }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center"
              >
                <div className="mb-8 p-4 bg-terracotta rounded-full">{value.icon}</div>
                <h3 className="text-xl font-display mb-4">{value.title}</h3>
                <p className="text-cream/50 font-sans text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="container mx-auto px-6 py-32 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="order-2 md:order-1 relative aspect-[4/5] overflow-hidden group">
          <img 
            src="/luxurious_plant_collection_hero_1774470148042.png" 
            alt="Showroom de Aura Plants" 
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
          />
        </div>
        <div className="order-1 md:order-2">
          <h2 className="text-5xl font-display text-dark mb-10 leading-tight">Más que una tienda, <br /> una <span className="italic">Experiencia</span></h2>
          <div className="space-y-8">
            <p className="text-muted leading-relaxed font-sans text-lg">
              En Aura Plants, entendemos que una planta es una inversión emocional. Por eso, no solo te vendemos una compañera verde, sino que te brindamos el conocimiento necesario para que prospere contigo.
            </p>
            <p className="text-muted leading-relaxed font-sans text-lg italic">
              "Cada espacio tiene su propia luz, y cada planta tiene su propio ritmo. Nuestra misión es encontrar el equilibrio perfecto entre ambos."
            </p>
            <button className="flex items-center gap-4 text-dark font-sans font-bold uppercase tracking-widest text-sm group">
              Explora nuestra tienda
              <div className="w-12 h-[1px] bg-dark group-hover:w-20 transition-all duration-300" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

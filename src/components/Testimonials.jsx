import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Valentina M.',
      location: 'Buenos Aires',
      text: '"Llegaron perfectas, mejor de lo que esperaba. El embalaje es una obra de arte y la tarjeta de cuidados fue súper útil."',
    },
    {
      id: 2,
      name: 'Lucas R.',
      location: 'Córdoba',
      text: '"Compré el Monstera y en dos semanas ya sacó hoja nueva. La calidad de las plantas es increíble, se nota el cuidado."',
    },
    {
      id: 3,
      name: 'Sofía T.',
      location: 'Rosario',
      text: '"El servicio de WhatsApp es un lujo. Tuve una consulta y me respondieron en minutos con fotos y todo. Súper recomendable."',
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-[#F0EBE0] text-center overflow-hidden">
      {/* Small Decorative Element from image */}
      <div className="flex justify-center mb-8 relative">
         <div className="absolute left-[35%] top-[-20%] opacity-20 hidden md:block">
            <div className="w-8 h-8 rounded-full border border-copper flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-copper"></div>
            </div>
         </div>
         <span className="text-copper font-sans text-[10px] font-bold uppercase tracking-[0.4em]">Lo que dicen</span>
      </div>

      <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-moss mb-12 md:mb-16 leading-tight">
        Clientes que <br /> <span className="italic text-mid-green font-light lowercase">ya florecieron</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {testimonials.map((test) => (
          <motion.div 
            key={test.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: test.id * 0.1 }}
            className="bg-cream/95 p-12 text-left relative flex flex-col justify-between group shadow-sm hover:shadow-xl transition-all duration-500 border-t-2 border-copper"
          >
            <div className="flex flex-col h-full text-left">
              <div className="mb-8 opacity-20">
                <svg width="30" height="24" viewBox="0 0 30 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-moss">
                  <path d="M0 24V11.1351C0 4.10811 5.16129 0 11.129 0V4.86486C8.22581 4.86486 7.41935 6.48649 7.41935 8.75676H11.129V24H0ZM16.6129 24V11.1351C16.6129 4.10811 21.7742 0 27.7419 0V4.86486C24.8387 4.86486 24.0323 6.48649 24.0323 8.75676H27.7419V24H16.6129Z" />
                </svg>
              </div>
              <p className="font-display text-base md:text-lg lg:text-xl text-moss/90 leading-relaxed italic mb-8 md:mb-10">
                {test.text}
              </p>
            </div>
            <div className="pt-6 border-t border-moss/5">
              <span className="font-sans text-[10px] font-bold text-copper uppercase tracking-[0.2em]">
                — {test.name}, {test.location}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

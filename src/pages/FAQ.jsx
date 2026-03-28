import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, MessageCircle } from 'lucide-react';

const faqData = [
  {
    question: "¿Realizan envíos a todo el país?",
    answer: "Sí, realizamos envíos a todas las provincias. Nuestras plantas viajan en embalajes especiales diseñados para mantener la humedad y proteger las hojas durante el trayecto."
  },
  {
    question: "¿Qué pasa si mi planta llega dañada?",
    answer: "Nuestra garantía Aura asegura que si tu planta llega con daños significativos, te enviaremos una nueva sin costo adicional. Solo necesitas enviarnos una foto dentro de las primeras 24 horas."
  },
  {
    question: "¿Cómo sé cuál es la planta ideal para mi casa?",
    answer: "Puedes realizar nuestro 'Plant Quiz' en la página de inicio o consultarnos directamente por chat. Analizamos tu luz y tiempo disponible para recomendarte la compañera perfecta."
  },
  {
    question: "¿Venden macetas y accesorios?",
    answer: "¡Próximamente! Estamos curando una colección exclusiva de cerámica artesanal que estará disponible muy pronto en nuestra tienda."
  },
  {
    question: "¿Las plantas raras son difíciles de cuidar?",
    answer: "No necesariamente. 'Rara' se refiere a su escasez en el mercado, no a su dificultad. En cada ficha de producto y en nuestra sección de 'Cuidado' te damos todos los tips para que crezca feliz."
  }
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-sand py-6">
      <button 
        onClick={onClick}
        className="w-full flex items-center justify-between text-left group"
      >
        <h3 className={`text-xl md:text-2xl font-display transition-colors ${isOpen ? 'text-terracotta' : 'text-dark group-hover:text-terracotta'}`}>
          {question}
        </h3>
        <div className={`p-2 rounded-full transition-all ${isOpen ? 'bg-terracotta text-cream rotate-180' : 'bg-sand text-dark'}`}>
          {isOpen ? <Minus size={20} /> : <Plus size={20} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pt-6 text-muted font-sans leading-relaxed text-lg italic">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="pt-24 pb-32 bg-cream min-h-screen">
      {/* Header */}
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-terracotta text-sm font-sans font-bold uppercase tracking-[0.4em] mb-4"
        >
          Soporte Aura
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-display text-dark mb-8 leading-tight tracking-tight"
        >
          Preguntas <br /> <span className="italic font-light">Frecuentes</span>
        </motion.h1>
        <p className="max-w-2xl mx-auto text-muted font-sans text-lg italic">
          Todo lo que necesitas saber sobre envíos, cuidados y nuestra garantía de satisfacción botánica.
        </p>
      </section>

      {/* FAQ List */}
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="bg-sand/20 p-8 md:p-16 border border-sand">
          {faqData.map((item, idx) => (
            <FAQItem 
              key={idx}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === idx}
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            />
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-24 bg-dark p-12 text-center text-cream relative overflow-hidden">
          <HelpCircle className="absolute -top-10 -left-10 text-cream opacity-5 size-48 rotate-12" />
          <h2 className="text-3xl font-display mb-6 relative z-10">¿Todavía tienes dudas?</h2>
          <p className="text-cream/60 mb-10 relative z-10">Nuestro equipo de soporte está disponible de Lunes a Viernes de 9 a 18 hs.</p>
          <button className="flex items-center gap-3 bg-terracotta text-cream px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-cream hover:text-dark transition-all mx-auto relative z-10 shadow-2xl">
            <MessageCircle size={18} /> Chatea con nosotros
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

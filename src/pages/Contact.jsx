import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Mail, Phone, MapPin, Clock, MessageCircle, Send, Share2, Globe } from 'lucide-react';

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
  },
  {
    question: "¿Cuánto tarda en llegar mi pedido?",
    answer: "Los pedidos se despachan dentro de las 48 hs hábiles. El tiempo de entrega varía según la provincia: CABA y GBA entre 1 y 3 días hábiles, resto del país entre 3 y 7 días hábiles."
  },
  {
    question: "¿Puedo devolver una planta?",
    answer: "Aceptamos devoluciones dentro de los 7 días de recibida la compra, siempre que la planta presente un problema atribuible al transporte o a diferencias significativas con lo publicado. Escribinos y lo resolvemos."
  }
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-sand py-6">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left group"
      >
        <h3 className={`text-lg md:text-xl font-display transition-colors pr-6 ${isOpen ? 'text-terracotta' : 'text-dark group-hover:text-terracotta'}`}>
          {question}
        </h3>
        <div className={`flex-shrink-0 p-2 rounded-full transition-all ${isOpen ? 'bg-terracotta text-cream' : 'bg-sand text-dark'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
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
            <p className="pt-4 text-muted font-sans leading-relaxed text-base italic">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail size={22} className="text-terracotta" />,
      label: 'Email',
      value: 'hola@auraplants.com.ar',
      sub: 'Respondemos en menos de 24 hs'
    },
    {
      icon: <Phone size={22} className="text-terracotta" />,
      label: 'Teléfono / WhatsApp',
      value: '+54 11 4567-8900',
      sub: 'Lun a Vie · 9:00 – 18:00 hs'
    },
    {
      icon: <MapPin size={22} className="text-terracotta" />,
      label: 'Ubicación',
      value: 'Buenos Aires, Argentina',
      sub: 'Envíos a todo el país'
    },
    {
      icon: <Clock size={22} className="text-terracotta" />,
      label: 'Horario de atención',
      value: 'Lun – Vie: 9:00 – 18:00',
      sub: 'Sáb: 10:00 – 14:00'
    }
  ];

  return (
    <div className="pt-24 pb-32 bg-cream min-h-screen">

      {/* ── Hero Header ── */}
      <section className="container mx-auto px-6 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-terracotta text-sm font-sans font-bold uppercase tracking-[0.4em] mb-4"
        >
          Aura Plants · Soporte
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-display text-dark mb-8 leading-tight tracking-tight"
        >
          Contacto &amp; <br /><span className="italic font-light">Soporte</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto text-muted font-sans text-lg italic"
        >
          Estamos aquí para ayudarte. Encontrá la respuesta a tus preguntas o ponete en contacto directo con nuestro equipo.
        </motion.p>
      </section>

      {/* ── Contact Cards ── */}
      <section className="container mx-auto px-6 max-w-6xl mb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-sand/30 border border-sand p-8 flex flex-col gap-4 hover:border-terracotta transition-colors group"
            >
              <div className="p-3 bg-cream w-fit border border-sand group-hover:border-terracotta transition-colors">
                {item.icon}
              </div>
              <div>
                <p className="font-sans text-xs font-bold uppercase tracking-widest text-muted mb-1">{item.label}</p>
                <p className="font-display text-dark text-lg leading-snug">{item.value}</p>
                <p className="font-sans text-xs text-muted mt-1 italic">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Form + Social ── */}
      <section className="container mx-auto px-6 max-w-6xl mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3 bg-sand/20 border border-sand p-10"
          >
            <h2 className="text-3xl font-display text-dark mb-2">Envianos un mensaje</h2>
            <p className="text-muted font-sans text-sm italic mb-8">Te respondemos dentro de las 24 hs hábiles.</p>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                <div className="p-4 bg-moss/10 border border-moss/30 rounded-full">
                  <Send size={32} className="text-moss" />
                </div>
                <p className="font-display text-2xl text-dark">¡Mensaje recibido!</p>
                <p className="text-muted font-sans text-sm italic">Nos pondremos en contacto muy pronto.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans text-xs font-bold uppercase tracking-widest text-muted mb-2">Nombre</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Tu nombre"
                      className="w-full bg-cream border border-sand py-3 px-4 font-sans text-sm text-dark focus:outline-none focus:border-terracotta transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-bold uppercase tracking-widest text-muted mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="tu@email.com"
                      className="w-full bg-cream border border-sand py-3 px-4 font-sans text-sm text-dark focus:outline-none focus:border-terracotta transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-muted mb-2">Asunto</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-cream border border-sand py-3 px-4 font-sans text-sm text-dark focus:outline-none focus:border-terracotta transition-colors appearance-none cursor-pointer"
                  >
                    <option value="">Seleccioná un tema</option>
                    <option value="pedido">Consulta sobre mi pedido</option>
                    <option value="planta">Pregunta sobre una planta</option>
                    <option value="garantia">Garantía / Devolución</option>
                    <option value="mayorista">Consulta mayorista</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block font-sans text-xs font-bold uppercase tracking-widest text-muted mb-2">Mensaje</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Contanos en qué podemos ayudarte..."
                    className="w-full bg-cream border border-sand py-3 px-4 font-sans text-sm text-dark focus:outline-none focus:border-terracotta transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-dark text-cream py-4 font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-terracotta transition-colors"
                >
                  <Send size={15} /> Enviar mensaje
                </button>
              </form>
            )}
          </motion.div>

          {/* Social / Extra Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div className="bg-dark text-cream p-10 flex flex-col gap-6">
              <h3 className="text-2xl font-display">Seguinos en redes</h3>
              <p className="font-sans text-cream/60 text-sm leading-relaxed italic">
                Compartimos tips, novedades y el detrás de escena de nuestro vivero.
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border border-cream/10 hover:border-terracotta hover:text-terracotta transition-all group"
                >
                  <Share2 size={20} />
                  <span className="font-sans text-sm font-bold tracking-wider">@aura.plants</span>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border border-cream/10 hover:border-terracotta hover:text-terracotta transition-all"
                >
                  <Globe size={20} />
                  <span className="font-sans text-sm font-bold tracking-wider">Aura Plants</span>
                </a>
                <a
                  href="https://wa.me/5491145678900"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border border-cream/10 hover:border-terracotta hover:text-terracotta transition-all"
                >
                  <MessageCircle size={20} />
                  <span className="font-sans text-sm font-bold tracking-wider">WhatsApp directo</span>
                </a>
              </div>
            </div>

            <div className="bg-sand/30 border border-sand p-8">
              <h3 className="font-display text-xl text-dark mb-3">Horarios de atención</h3>
              <ul className="space-y-3 font-sans text-sm text-muted">
                <li className="flex justify-between border-b border-sand pb-3">
                  <span className="font-bold text-dark uppercase tracking-wide text-xs">Lunes – Viernes</span>
                  <span>9:00 – 18:00 hs</span>
                </li>
                <li className="flex justify-between border-b border-sand pb-3">
                  <span className="font-bold text-dark uppercase tracking-wide text-xs">Sábados</span>
                  <span>10:00 – 14:00 hs</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-bold text-dark uppercase tracking-wide text-xs">Domingos</span>
                  <span className="italic">Cerrado</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-terracotta text-sm font-sans font-bold uppercase tracking-[0.4em] mb-4">Preguntas Frecuentes</p>
          <h2 className="text-5xl md:text-6xl font-display text-dark leading-tight tracking-tight">
            Todo lo que <br /><span className="italic font-light">necesitás saber</span>
          </h2>
        </div>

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
      </section>
    </div>
  );
};

export default Contact;

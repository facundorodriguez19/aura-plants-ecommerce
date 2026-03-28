import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Droplets, Sun, Thermometer, Leaf, Palette, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const PlantModal = ({ plant, isOpen, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const { addToCart } = useCart();

  if (!plant) return null;

  const images = plant.gallery || [plant.image];

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 mb:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-[950px] bg-cream overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[95vh] md:max-h-[85vh] md:h-auto rounded-md"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-[60] p-2 bg-dark/5 hover:bg-dark/10 rounded-full transition-colors text-dark"
            >
              <X size={20} />
            </button>

            {/* Left Col - Visual / Gallery */}
            <div 
              className="w-full md:w-1/2 bg-sand/30 flex flex-col relative overflow-hidden h-[35vh] sm:h-[40vh] md:h-auto min-h-[220px] md:min-h-full shrink-0 border-b md:border-b-0 md:border-r border-sand/30" 
              style={{ backgroundColor: `${plant.color}10` }}
            >
              <div className="flex-grow relative overflow-hidden group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImageIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full relative"
                  >
                    <img 
                      src={images[activeImageIndex]} 
                      alt={plant.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div 
                      className="absolute inset-0 items-center justify-center"
                      style={{ display: 'none', backgroundColor: `${plant.color}30` }}
                    >
                      <Leaf size={80} className="text-moss/20" strokeWidth={0.8} />
                    </div>
                  </motion.div>
                </AnimatePresence>


                {images.length > 1 && (
                  <>
                    <button 
                      onClick={handlePrev}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-cream/80 hover:bg-cream text-dark rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      onClick={handleNext}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-cream/80 hover:bg-cream text-dark rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                {/* Main Badge */}
                <div className="absolute top-6 left-6">
                    <div className="bg-moss/90 text-cream px-3 py-1 text-[8px] font-bold uppercase tracking-[0.3em] backdrop-blur-sm">
                        {plant.category}
                    </div>
                </div>
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex p-4 gap-3 bg-white/40 overflow-x-auto no-scrollbar">
                  {images.map((img, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 flex-shrink-0 border-2 transition-all ${activeImageIndex === idx ? 'border-copper scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <img src={img} className="w-full h-full object-cover" alt="" />
                    </button>
                  ))}
                </div>
              )}
              
              {/* ID Badge */}
              <div className="absolute bottom-6 right-6">
                <div className="text-3xl font-display text-dark/10">
                  #{plant.id.toString().padStart(2, '0')}
                </div>
              </div>
            </div>

            {/* Details (Right Side) */}
            <div className="w-full md:w-1/2 flex flex-col flex-1 min-h-0 md:min-h-full">
              
              {/* Scrollable Content */}
              <div className="flex-1 p-6 md:p-10 overflow-y-auto text-left flex flex-col">
                <div className="mb-6">
                    <span className="text-copper font-sans text-[11px] font-bold uppercase tracking-[0.3em] mb-4 block">Detalles de Especie</span>
                    <h2 className="text-4xl md:text-5xl font-display font-medium text-dark mb-4 text-left leading-[1.1]">
                        {plant.name}
                    </h2>
                    <div className="flex gap-2">
                        <span className="bg-sand/40 text-moss px-3 py-1 text-[10px] font-bold uppercase tracking-widest leading-none flex items-center border border-moss/10">{plant.type}</span>
                        <span className="bg-sand/40 text-moss px-3 py-1 text-[10px] font-bold uppercase tracking-widest leading-none flex items-center border border-moss/10">{plant.difficulty}</span>
                    </div>
                </div>

                <div className="space-y-10 mb-6">
                    <p className="text-muted leading-relaxed font-sans italic text-lg border-l-2 border-copper/20 pl-6 py-2">
                        "{plant.description}"
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 md:gap-x-10 md:gap-y-10">
                    <section className="text-left flex items-start gap-4 md:gap-5">
                        <div className="shrink-0 w-10 h-10 bg-copper/5 rounded-full flex items-center justify-center">
                            <Sun size={18} className="text-copper" />
                        </div>
                        <div>
                            <h3 className="text-dark font-sans font-bold text-[10px] uppercase tracking-widest mb-1.5">Luz</h3>
                            <p className="text-muted text-[13px] leading-tight font-medium">{plant.light}</p>
                        </div>
                    </section>
                    <section className="text-left flex items-start gap-4 md:gap-5">
                        <div className="shrink-0 w-10 h-10 bg-copper/5 rounded-full flex items-center justify-center">
                            <Droplets size={18} className="text-copper" />
                        </div>
                        <div>
                            <h3 className="text-dark font-sans font-bold text-[10px] uppercase tracking-widest mb-1.5">Agua</h3>
                            <p className="text-muted text-[13px] leading-tight font-medium">{plant.water}</p>
                        </div>
                    </section>
                    <section className="text-left flex items-start gap-4 md:gap-5">
                        <div className="shrink-0 w-10 h-10 bg-copper/5 rounded-full flex items-center justify-center">
                            <Thermometer size={18} className="text-copper" />
                        </div>
                        <div>
                            <h3 className="text-dark font-sans font-bold text-[10px] uppercase tracking-widest mb-1.5">Temp</h3>
                            <p className="text-muted text-[13px] leading-tight font-medium">{plant.temp}</p>
                        </div>
                    </section>
                    <section className="text-left flex items-start gap-4 md:gap-5">
                        <div className="shrink-0 w-10 h-10 bg-copper/5 rounded-full flex items-center justify-center">
                            <Palette size={18} className="text-copper" />
                        </div>
                        <div>
                            <h3 className="text-dark font-sans font-bold text-[10px] uppercase tracking-widest mb-1.5">Colores</h3>
                            <div className="flex gap-1 flex-wrap">
                                {plant.colors?.map((c, i) => (
                                    <span key={i} className="text-muted text-[13px] leading-tight font-medium">{c}{i < plant.colors.length - 1 ? ',' : ''}</span>
                                ))}
                            </div>
                        </div>
                    </section>
                    </div>

                    <section className="bg-sand/20 p-5 border border-sand">
                    <h3 className="text-dark font-sans font-bold text-[10px] uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                        <Leaf size={12} className="text-copper" /> Tip de Cuidado
                    </h3>
                    <p className="text-muted text-sm italic leading-relaxed">
                        {plant.wateringInfo}
                    </p>
                    </section>
                </div>
              </div>

              {/* Sticky Footer for CTA */}
              <div className="p-6 md:p-10 pt-5 md:pt-6 border-t border-sand bg-cream shrink-0 flex items-center justify-between">
                <span className="text-2xl font-display text-dark">${plant.price}</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(plant);
                  }}
                  className="bg-dark text-cream px-8 py-3 font-sans font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-copper transition-all shadow-lg transform hover:-translate-y-0.5"
                >
                  Agregar al Carrito
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default PlantModal;

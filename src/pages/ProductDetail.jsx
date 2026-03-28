import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Plus, Minus, Droplets, Sun, Thermometer, ShoppingBag, ArrowLeft, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { plants } from '../data/plants';
import ProductCard from '../components/ProductCard';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('care');

  const careRef = useRef(null);
  const relatedRef = useRef(null);
  const isCareInView = useInView(careRef, { once: true, margin: "-100px" });
  const isRelatedInView = useInView(relatedRef, { once: true, margin: "-100px" });

  const plant = plants.find(p => p.id === parseInt(id));
  const relatedPlants = plants.filter(p => p.id !== parseInt(id)).slice(0, 3);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!plant) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-cream gap-6 text-center px-4">
        <h2 className="text-4xl font-display text-dark">Planta no encontrada</h2>
        <Link to="/shop" className="text-terracotta font-sans text-xs font-bold uppercase tracking-widest border-b border-terracotta hover:text-dark hover:border-dark transition-all">
          Volver a la Tienda
        </Link>
      </div>
    );
  }

  const careItems = [
    { icon: <Sun size={20} />, label: 'Luz', value: plant.light },
    { icon: <Droplets size={20} />, label: 'Agua', value: plant.water },
    { icon: <Thermometer size={20} />, label: 'Temp', value: plant.temp },
  ];

  return (
    <div className="bg-cream min-h-screen pt-12 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Breadcrumb / Back */}
        <Link to="/shop" className="inline-flex items-center gap-2 text-muted hover:text-dark transition-colors font-sans font-bold text-xs uppercase tracking-widest mb-16 group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Volver a la Colección
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Gallery */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="aspect-[4/5] bg-sand/30 flex items-center justify-center relative overflow-hidden rounded-sm" style={{ backgroundColor: `${plant.color}20` }}>
              <div className="absolute top-8 left-8">
                <Leaf className="text-sage opacity-20 w-32 h-32 transform -rotate-45" />
              </div>
              <svg viewBox="0 0 100 100" className="w-1/2 h-1/2 text-dark fill-dark">
                <path d="M50 10V90M50 30C30 30 20 50 20 50C20 50 30 70 50 70M50 30C70 30 80 50 80 50C80 50 70 70 50 70" stroke="currentColor" strokeWidth="2" fill="none" />
                <path d="M50 20Q40 40 50 60Q60 40 50 20" fill="currentColor" />
              </svg>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <div className="mb-12 border-b border-sand pb-8">
              <span className={`inline-block mb-6 text-cream text-[10px] uppercase font-bold tracking-[0.2em] px-3 py-1 ${plant.category === 'Rara' ? 'bg-terracotta' : 'bg-sage'}`}>
                Colección {plant.category}
              </span>
              <h1 className="text-6xl font-display font-medium text-dark mb-6 tracking-tight leading-none italic">{plant.name}</h1>
              <p className="text-3xl font-display text-dark">${plant.price.toFixed(2)}</p>
            </div>

            <p className="font-sans text-muted leading-relaxed text-lg mb-12 max-w-lg italic">
              Trae una pieza de lujo sostenible a tu hogar con la {plant.name}. 
              Conocida por sus impresionantes detalles de tipo {plant.type.toLowerCase()} y su gran resistencia.
            </p>

            {/* Selector Qty & Add to Cart */}
            <div className="flex flex-wrap gap-6 mb-16">
              <div className="flex items-center gap-6 py-4 px-6 border border-sand bg-white text-dark h-16">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="hover:text-terracotta transition-colors p-1"
                >
                  <Minus size={20} />
                </button>
                <span className="font-sans text-xl font-bold w-6 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="hover:text-terracotta transition-colors p-1"
                >
                  <Plus size={20} />
                </button>
              </div>

              <motion.button 
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  for(let i=0; i<quantity; i++) addToCart(plant);
                }}
                className="flex-1 min-w-[200px] h-16 bg-dark text-cream p-5 font-sans font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-terracotta transition-all shadow-xl"
              >
                Añadir al Carrito <ShoppingBag size={20} />
              </motion.button>
            </div>

            {/* Care Tabs */}
            <div className="border-t border-sand pt-12">
              <div className="flex gap-10 mb-10 border-b border-sand">
                <button 
                  onClick={() => setActiveTab('care')}
                  className={`font-sans text-xs font-bold uppercase tracking-widest pb-4 transition-all relative ${activeTab === 'care' ? 'text-dark font-bold' : 'text-muted'}`}
                >
                  Guía de Cuidado
                  {activeTab === 'care' && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-1 bg-terracotta" />
                  )}
                </button>
                <button 
                  onClick={() => setActiveTab('shipping')}
                  className={`font-sans text-xs font-bold uppercase tracking-widest pb-4 transition-all relative ${activeTab === 'shipping' ? 'text-dark font-bold' : 'text-muted'}`}
                >
                  Envío
                  {activeTab === 'shipping' && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-1 bg-terracotta" />
                  )}
                </button>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'care' ? (
                  <motion.div 
                    ref={careRef}
                    key="care"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
                  >
                    {careItems.map((item, idx) => (
                      <motion.div 
                        key={idx} 
                        initial={{ opacity: 0, y: 20 }}
                        animate={isCareInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: idx * 0.1 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-3 text-terracotta">
                          {item.icon}
                          <h4 className="font-sans font-bold text-[10px] uppercase tracking-widest leading-none text-dark">{item.label}</h4>
                        </div>
                        <p className="font-sans text-sm text-muted">{item.value}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="shipping"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="font-sans text-sm text-muted leading-relaxed mb-12 italic"
                  >
                    Envío neutro en carbono en todos los pedidos superiores a $60. Embalaje sostenible.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Related Plants */}
        <section ref={relatedRef} className="border-t border-sand pt-24">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div>
              <span className="text-terracotta font-sans text-xs font-bold uppercase tracking-[0.2em] mb-4 block underline decoration-sand decoration-2">Colección</span>
              <h2 className="text-5xl font-display font-medium text-dark italic leading-tight">También te podría gustar</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {relatedPlants.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;

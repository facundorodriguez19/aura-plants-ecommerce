import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Leaf, Droplets, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import PlantModal from './PlantModal';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'principiante': return 'bg-sage';
      case 'intermedio': return 'bg-dark opacity-80';
      case 'avanzado': return 'bg-terracotta';
      default: return 'bg-muted';
    }
  };

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'rara': return 'bg-terracotta';
      case 'suculenta': return 'bg-sage';
      case 'tropical': return 'bg-[#4A5E3A]'; // Moss
      default: return 'bg-dark';
    }
  };

  return (
    <>
      <motion.div 
        layout
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        className="group flex flex-col items-center cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Image Section */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="relative mb-6 w-full aspect-[4/5] flex items-center justify-center overflow-hidden transition-all duration-500 rounded-sm"
          style={{ backgroundColor: `${product?.color}30` || 'var(--sand)' }}
        >
          {/* Image */}
          <div className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-110">
            {product?.image ? (
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <div
              className="absolute inset-0 items-center justify-center bg-sand/20"
              style={{ display: product?.image ? 'none' : 'flex', backgroundColor: `${product?.color}20` }}
            >
              <Leaf size={60} className="text-moss/30" strokeWidth={1} />
            </div>
            
            {/* Soft Shadow Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark/10 to-transparent opacity-40"></div>
          </div>

          {/* Hover Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-dark/20 flex flex-col items-center justify-end pb-8"
          >
            <div className="flex flex-col gap-2 w-[80%]">
              <motion.button 
                initial={{ y: 10, opacity: 0 }}
                whileHover={{ y: 0, opacity: 1 }}
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="bg-cream text-dark px-6 py-3 font-sans font-medium text-sm transition-transform duration-300 shadow-xl border border-sand hover:bg-dark hover:text-cream w-full"
              >
                Comprar
              </motion.button>
              <div 
                className="text-cream text-[10px] font-sans font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 opacity-80"
              >
                <Eye size={12} /> Ver detalles
              </div>
            </div>
          </motion.div>

          {/* Category Badge */}
          <span className={`absolute top-4 left-4 ${getCategoryColor(product.category)} text-cream text-[10px] uppercase font-bold tracking-widest px-3 py-1`}>
            {product.category}
          </span>
        </motion.div>

        {/* Info Section */}
        <div className="w-full text-center px-2">
          <h3 className="text-2xl font-display font-medium text-dark mb-1 tracking-tight">
            {product.name}
          </h3>
          
          <div className="flex items-center justify-center gap-3 mb-4 text-[10px] font-sans text-muted uppercase tracking-widest font-semibold">
            <span className="flex items-center gap-1"><Leaf size={10} /> {product.type}</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Droplets size={10} /> {product.care}</span>
          </div>

          <div className="flex items-center justify-between border-t border-sand pt-4 mt-auto">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${getDifficultyColor(product.difficulty)}`}></span>
              <span className="text-[10px] font-sans font-bold text-dark uppercase tracking-tighter">
                {product.difficulty}
              </span>
            </div>
            <span className="text-xl font-display text-dark/80">${product.price}</span>
          </div>
        </div>
      </motion.div>

      <PlantModal 
        plant={product} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default ProductCard;


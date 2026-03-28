import React, { useState, useMemo, useEffect } from 'react';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';

const ProductGrid = ({ plants, columns = 3 }) => {
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState(() => {
    const cat = searchParams.get('categoria');
    return cat ? cat.toLowerCase() : 'todas';
  });

  // Sync filter when URL query param changes (e.g. navigating footer links)
  useEffect(() => {
    const cat = searchParams.get('categoria');
    setActiveFilter(cat ? cat.toLowerCase() : 'todas');
  }, [searchParams]);

  const filteredPlants = useMemo(() => {
    if (activeFilter === 'todas') return plants;
    return plants.filter(plant => plant.category?.toLowerCase() === activeFilter.toLowerCase());
  }, [plants, activeFilter]);

  const filters = [
    { id: 'todas', label: 'Todas' },
    { id: 'tropical', label: 'Tropicales' },
    { id: 'suculenta', label: 'Suculentas' },
    { id: 'rara', label: 'Raras' }
  ];

  const gridColsClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section className="px-6 md:px-12 py-16 bg-cream">
      {/* Filter Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-6 mb-16">
        {filters.map(filter => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`font-sans text-xs font-bold uppercase tracking-widest px-6 py-2 transition-all duration-300 border-b-2 relative ${
              activeFilter === filter.id 
                ? 'text-dark' 
                : 'text-muted hover:text-dark'
            }`}
          >
            {filter.label}
            {activeFilter === filter.id && (
              <motion.div 
                layoutId="underline"
                className="absolute bottom-0 left-0 w-full h-[2px] bg-terracotta"
              />
            )}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div 
        layout
        className={`grid ${gridColsClasses[columns]} gap-x-10 gap-y-16 min-h-[400px]`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredPlants.map((plant, index) => (
            <ProductCard 
              key={plant.id} 
              product={plant} 
              index={index} 
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {filteredPlants.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="text-center py-20 text-muted font-display text-2xl"
          >
            No se encontraron plantas en esta colección.
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProductGrid;

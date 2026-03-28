import React, { useEffect } from 'react';
import { Leaf, X, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = () => {
  const { toast, hideToast } = useCart();

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        hideToast();
      }, 3000); 
      return () => clearTimeout(timer);
    }
  }, [toast.visible, hideToast]);
  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div 
          initial={{ y: -20, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.95 }}
          className="fixed top-24 left-4 md:left-8 z-[300] flex items-center gap-3 bg-dark/95 text-cream py-3 px-4 shadow-xl rounded-lg backdrop-blur-md border border-cream/10 w-[calc(100vw-2rem)] max-w-sm pointer-events-auto"
        >
          <div className="bg-moss text-cream shrink-0 p-1.5 rounded-full flex items-center justify-center">
            <Check size={16} strokeWidth={3} />
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="font-sans text-[13px] sm:text-sm font-medium tracking-wide leading-tight break-words">
              {toast.message}
            </p>
          </div>

          <button 
            onClick={hideToast}
            className="p-1 shrink-0 hover:bg-cream/20 rounded-full transition-colors text-cream/60 hover:text-cream ml-1"
          >
            <X size={16} />
          </button>

          {/* Progress Bar */}
          <motion.div 
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 3, ease: "linear" }}
            className="absolute bottom-0 left-0 h-[3px] bg-moss w-full origin-left rounded-b-lg opacity-80"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;

import React, { useEffect } from 'react';
import { Leaf, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = () => {
  const { toast, hideToast } = useCart();

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        hideToast();
      }, 2500); // User requested 2.5s
      return () => clearTimeout(timer);
    }
  }, [toast.visible, hideToast]);

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-4 bg-dark text-cream py-4 px-8 shadow-2xl rounded-sm backdrop-blur-md border border-leaf/20 min-w-[320px]"
        >
          <div className="bg-leaf p-2 rounded-full flex items-center justify-center">
            <Leaf size={16} fill="white" />
          </div>
          <div className="flex-1">
            <p className="font-sans text-sm font-medium tracking-tight">
              {toast.message}
            </p>
          </div>
          <button 
            onClick={hideToast}
            className="p-1 hover:bg-cream/10 rounded-full transition-colors text-cream/40 hover:text-cream"
          >
            <X size={16} />
          </button>

          {/* Progress Bar */}
          <motion.div 
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 2.5, ease: "linear" }}
            className="absolute bottom-0 left-0 h-1 bg-leaf w-full origin-left"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;

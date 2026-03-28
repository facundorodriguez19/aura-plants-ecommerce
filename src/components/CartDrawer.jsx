import React from 'react';
import { X, Plus, Minus, CreditCard, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = () => {
  const { cart, isOpen, closeCart, updateQty, removeFromCart, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden flex justify-end">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-dark backdrop-blur-[2px]"
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md bg-cream shadow-2xl h-full flex flex-col"
          >
            {/* Header */}
            <div className="px-8 py-6 border-b border-sand flex items-center justify-between">
              <h2 className="text-3xl font-display text-dark tracking-tight">Tu Carrito</h2>
              <button 
                onClick={closeCart}
                className="p-2 hover:bg-sand rounded-full transition-colors text-dark"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-8 py-6 space-y-10 scrollbar-thin scrollbar-thumb-sand">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <span className="w-16 h-16 bg-sand rounded-full flex items-center justify-center mb-6">
                    <Trash2 size={24} className="text-muted" />
                  </span>
                  <p className="text-xl font-display text-dark mb-4 italic leading-tight">
                    Tu carrito está vacío.
                  </p>
                  <button 
                    onClick={closeCart}
                    className="text-terracotta font-sans text-xs font-bold uppercase tracking-widest border-b border-terracotta hover:text-dark hover:border-dark transition-all"
                  >
                    Explorar la Tienda
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-10">
                  {cart.map((item) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={item.id} 
                      className="flex gap-6 items-start group"
                    >
                      {/* Small Image */}
                      <div 
                        className="w-24 aspect-square bg-sand flex items-center justify-center relative overflow-hidden shrink-0" 
                        style={{ backgroundColor: `${item.color}30` }}
                      >
                        <svg viewBox="0 0 100 100" className="w-12 h-12 text-dark fill-dark">
                          <path d="M50 10V90M50 30C30 30 20 50 20 50C20 50 30 70 50 70M50 30C70 30 80 50 80 50C80 50 70 70 50 70" stroke="currentColor" strokeWidth="2" fill="none" />
                        </svg>
                      </div>

                      {/* Info */}
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between">
                          <h4 className="font-display text-xl text-dark pr-4">{item.name}</h4>
                          <span className="font-display text-xl text-dark">${item.price}</span>
                        </div>
                        <p className="font-sans text-[10px] text-muted uppercase tracking-widest leading-none font-semibold">{item.type}</p>
                        
                        <div className="flex items-center justify-between pt-4">
                          {/* Qty Controls */}
                          <div className="flex items-center gap-4 py-1.5 px-3 border border-sand bg-white text-dark">
                            <button 
                              onClick={() => updateQty(item.id, Math.max(1, item.quantity - 1))}
                              className="hover:text-terracotta transition-colors p-1"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="font-sans text-sm font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQty(item.id, item.quantity + 1)}
                              className="hover:text-terracotta transition-colors p-1"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {/* Remove */}
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-muted hover:text-terracotta transition-colors flex items-center justify-center p-2 rounded-full hover:bg-terracotta/10"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-8 bg-sand/30 border-t border-sand">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-dark font-sans font-bold uppercase tracking-widest text-xs">Total</span>
                  <span className="text-3xl font-display text-dark">${totalPrice.toFixed(2)}</span>
                </div>
                
                <button className="w-full bg-dark text-cream p-5 font-sans font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-terracotta transition-colors shadow-xl active:scale-[0.98]">
                  Finalizar Compra <CreditCard size={18} />
                </button>
                <p className="text-center text-[10px] text-muted mt-4 font-sans uppercase tracking-tight">Envío e impuestos calculados al pagar.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;

import React, { useState, useEffect } from 'react';
import ProductGrid from '../components/ProductGrid';
import { plants } from '../data/plants';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Leaf, CheckCircle, Loader } from 'lucide-react';

// ── Subscription Modal ──────────────────────────────────────────────────────
const SubscribeModal = ({ isOpen, onClose }) => {
  const [email, setEmail]       = useState('');
  const [status, setStatus]     = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) { setEmail(''); setStatus('idle'); setErrorMsg(''); }
  }, [isOpen]);

  const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setErrorMsg('Por favor ingresá un correo válido.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    // Simulate async subscription (replace with real API call if needed)
    await new Promise((r) => setTimeout(r, 1400));

    // Persist in localStorage so the user isn't asked again
    const existing = JSON.parse(localStorage.getItem('aura_subscribers') || '[]');
    if (!existing.includes(email)) {
      localStorage.setItem('aura_subscribers', JSON.stringify([...existing, email]));
    }

    setStatus('success');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark/70 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative w-full max-w-lg bg-cream overflow-hidden shadow-2xl"
          >
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 rounded-full hover:bg-sand/60 transition-colors text-dark/60 hover:text-dark"
            >
              <X size={20} />
            </button>

            {status !== 'success' ? (
              <>
                {/* Header strip */}
                <div className="bg-moss px-10 pt-12 pb-8 text-cream text-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-5 pointer-events-none select-none flex items-center justify-center">
                    <Leaf size={220} strokeWidth={0.5} className="rotate-12" />
                  </div>
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-cream/60 mb-3 relative z-10">
                    Lista de la Selva
                  </p>
                  <h2 className="text-4xl font-display relative z-10 leading-tight">
                    Sé el primero<br />
                    <span className="italic font-light text-copper">en saberlo</span>
                  </h2>
                </div>

                {/* Body */}
                <div className="px-10 py-10">
                  <p className="text-muted font-sans text-sm leading-relaxed mb-8 text-center italic">
                    Cada domingo lanzamos nuevas especies raras y tropicales. Suscríbete y recibí acceso
                    anticipado, descuentos exclusivos y consejos botánicos en tu correo.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="relative">
                      <Mail
                        size={16}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
                        placeholder="tu@correo.com"
                        autoFocus
                        className="w-full bg-sand/30 border border-sand focus:border-terracotta outline-none py-4 pl-12 pr-4 font-sans text-sm text-dark transition-colors placeholder:text-muted/60"
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-terracotta font-sans text-xs font-medium">{errorMsg}</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full bg-dark text-cream py-4 font-sans font-bold text-[11px] uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-terracotta transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader size={15} className="animate-spin" />
                          Procesando…
                        </>
                      ) : (
                        <>
                          <Leaf size={14} />
                          Unirme a la Lista
                        </>
                      )}
                    </button>
                  </form>

                  <p className="text-muted/50 font-sans text-[10px] text-center mt-6 uppercase tracking-wider">
                    Sin spam. Podés darte de baja cuando quieras.
                  </p>
                </div>
              </>
            ) : (
              /* ── Success State ── */
              <div className="px-10 py-16 flex flex-col items-center text-center gap-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                  className="p-5 bg-moss/10 border border-moss/30 rounded-full"
                >
                  <CheckCircle size={44} className="text-moss" strokeWidth={1.5} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-3"
                >
                  <h3 className="text-3xl font-display text-dark">¡Bienvenida a la selva!</h3>
                  <p className="text-muted font-sans text-sm leading-relaxed italic max-w-xs">
                    Tu correo <span className="text-dark font-semibold not-italic">{email}</span> fue
                    agregado. Cada domingo estarás entre los primeros en descubrir nuevas plantas.
                  </p>
                </motion.div>

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  onClick={onClose}
                  className="mt-4 bg-dark text-cream px-10 py-3 font-sans font-bold text-[11px] uppercase tracking-widest hover:bg-terracotta transition-colors"
                >
                  Continuar explorando
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// ── Shop Page ───────────────────────────────────────────────────────────────
const Shop = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-sand/30 py-24 px-6 md:px-12 border-b border-sand">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-terracotta font-sans text-xs font-bold uppercase tracking-[0.2em] mb-4 block underline underline-offset-8 decoration-sand decoration-2">
            Catálogo
          </span>
          <h1 className="text-6xl md:text-7xl font-display font-medium text-dark mb-8 italic">
            Curaduría Botánica
          </h1>
          <p className="font-sans text-muted leading-relaxed max-w-xl mx-auto italic leading-tight">
            Desde selvas profundas hasta desiertos lejanos, encuentra la compañera verde perfecta para cada rincón de tu vida.
          </p>
        </div>
      </section>

      <div className="bg-cream py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <ProductGrid plants={plants} columns={3} />
        </div>
      </div>

      {/* Newsletter / CTA Section */}
      <section className="bg-dark text-cream py-24 px-6 flex flex-col items-center">
        <h2 className="text-4xl font-display mb-8">¿No encuentras lo que buscas?</h2>
        <p className="font-sans text-cream/70 text-center max-w-md mb-12 uppercase text-[10px] tracking-widest font-bold">
          Lanzamos nuevas especies cada domingo. Suscríbete para ser el primero en recibirlas 🌿.
        </p>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-terracotta text-cream px-12 py-4 font-sans font-bold text-xs uppercase tracking-widest hover:bg-cream hover:text-dark transition-all shadow-xl"
        >
          Únete a la Lista de la Selva
        </button>
      </section>

      <SubscribeModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default Shop;

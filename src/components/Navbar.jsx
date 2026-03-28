import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { totalItems, openCart } = useCart();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navbarClasses = (isScrolled || !isHomePage)
    ? 'bg-cream/90 backdrop-blur-md py-4 border-b border-moss/10 shadow-sm'
    : 'bg-transparent py-6';

  const textClasses = (isScrolled || !isHomePage)
    ? 'text-moss'
    : 'text-cream';

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-500 px-6 md:px-12 flex items-center justify-between ${navbarClasses}`}>
      {/* Logo */}
      <Link to="/" className={`text-2xl md:text-3xl font-display font-semibold tracking-tight flex items-center gap-2 group ${textClasses}`}>
        Aura Plants<span className="text-copper">.</span>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-12">
        <Link to="/shop" className={`font-sans text-[11px] font-semibold hover:text-copper transition-colors uppercase tracking-[0.2em] ${textClasses}`}>Tienda</Link>
        <Link to="/plant-care" className={`font-sans text-[11px] font-semibold hover:text-copper transition-colors uppercase tracking-[0.2em] ${textClasses}`}>Cuidado</Link>
        <Link to="/about" className={`font-sans text-[11px] font-semibold hover:text-copper transition-colors uppercase tracking-[0.2em] ${textClasses}`}>Nosotros</Link>
        <Link to="/contacto" className={`font-sans text-[11px] font-semibold hover:text-copper transition-colors uppercase tracking-[0.2em] ${textClasses}`}>Contacto</Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        <button 
          onClick={openCart}
          className={`relative transition-all transform hover:scale-110 flex items-center gap-2 group hover:text-copper ${textClasses}`}
        >
          <span className="hidden md:inline font-sans text-[10px] font-bold uppercase tracking-widest">Carrito</span>
          <div className="relative">
            <ShoppingBag size={22} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-copper text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </div>
        </button>

        <button 
          className="md:hidden text-moss"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-cream border-b border-sand p-8 flex flex-col gap-6 md:hidden shadow-xl animate-fade-in text-moss">
          <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-xs font-bold uppercase tracking-widest">Tienda</Link>
          <Link to="/plant-care" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-xs font-bold uppercase tracking-widest">Cuidado</Link>
          <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-xs font-bold uppercase tracking-widest">Nosotros</Link>
          <Link to="/contacto" onClick={() => setIsMobileMenuOpen(false)} className="font-sans text-xs font-bold uppercase tracking-widest">Contacto</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

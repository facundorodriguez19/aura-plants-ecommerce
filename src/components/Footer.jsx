import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, Share2, Heart, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark text-cream pt-24 pb-12 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
        {/* Brand & Description */}
        <div className="space-y-8">
          <Link to="/" className="text-4xl font-display font-bold text-cream">
            Aura<span className="text-terracotta">.</span>Plants
          </Link>
          <p className="font-sans text-muted leading-relaxed text-sm max-w-xs">
            Curaduría de plantas raras y tropicales para tu santuario personal. Llevamos la naturaleza directamente a tu hogar.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-muted/10 hover:bg-muted/20 transition-colors border border-muted/20 hover:text-terracotta"><HomeIcon size={18} /></a>
            <a href="#" className="p-2 bg-muted/10 hover:bg-muted/20 transition-colors border border-muted/20 hover:text-terracotta"><Share2 size={18} /></a>
            <a href="#" className="p-2 bg-muted/10 hover:bg-muted/20 transition-colors border border-muted/20 hover:text-terracotta"><Heart size={18} /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-8">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-sand">Tienda</h4>
          <ul className="space-y-4 font-sans text-muted text-sm tracking-tight flex flex-col">
            <Link to="/shop?categoria=rara"      className="hover:text-cream transition-colors">Plantas Raras</Link>
            <Link to="/shop?categoria=tropical"  className="hover:text-cream transition-colors">Tropicales</Link>
            <Link to="/shop?categoria=suculenta" className="hover:text-cream transition-colors">Suculentas</Link>
            <Link to="/about" className="hover:text-cream transition-colors">Nosotros</Link>
          </ul>
        </div>

        {/* Company */}
        <div className="space-y-8">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-sand">Soporte</h4>
          <ul className="space-y-4 font-sans text-muted text-sm tracking-tight flex flex-col">
            <Link to="/shop" className="hover:text-cream transition-colors">Tienda</Link>
            <Link to="/contacto" className="hover:text-cream transition-colors">Preguntas Frecuentes</Link>
            <Link to="/plant-care" className="hover:text-cream transition-colors">Guía de Cuidado</Link>
            <Link to="/contacto" className="hover:text-cream transition-colors">Contacto</Link>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-8">
          <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-sand">Newsletter</h4>
          <p className="font-sans text-muted text-sm leading-tight">Únete a nuestra comunidad para recibir consejos botánicos y lanzamientos exclusivos.</p>
          <div className="flex flex-col gap-3">
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={16} />
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="w-full bg-muted/10 border border-muted/20 py-4 pl-12 pr-4 font-sans text-sm focus:outline-none focus:border-terracotta transition-colors"
              />
            </div>
            <button className="w-full bg-cream text-dark py-4 font-sans font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-terracotta hover:text-cream transition-colors">
              Suscribirse <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 border-t border-muted/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="font-sans text-[10px] text-muted uppercase tracking-[0.2em]">
          &copy; 2026 Aura Plants. Todos los derechos reservados.
        </p>
        <div className="flex gap-10 font-sans text-[10px] text-muted uppercase tracking-[0.2em]">
          <a href="#" className="hover:text-cream transition-colors">Política de Privacidad</a>
          <a href="#" className="hover:text-cream transition-colors">Términos de Servicio</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

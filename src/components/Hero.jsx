import React from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, delay: 0.1 }
    }
  };

  const imageVariants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 1.2, ease: "easeOut", delay: 0.3 }
    }
  };

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center lg:justify-start bg-moss text-cream overflow-hidden px-6 md:px-12 lg:px-24 pt-24 pb-12 lg:py-0">
      {/* Decorative Background Patterns */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Soft Radial Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_rgba(255,255,255,0.05),_transparent)]"></div>
        
        {/* Large Decorative Leaves */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.08, scale: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] text-cream"
        >
          <Leaf className="w-full h-full transform rotate-[150deg]" strokeWidth={0.5} />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 2.5, delay: 0.5 }}
          className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] text-cream"
        >
          <Leaf className="w-full h-full transform -rotate-12" strokeWidth={0.5} />
        </motion.div>

        {/* Small Dot/Ring Element from Image */}
        <div className="absolute top-[15%] right-[25%] opacity-20">
          <div className="w-8 h-8 rounded-full border border-copper flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-copper"></div>
          </div>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl w-full pt-10 lg:pt-0"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="inline-block mb-10">
          <div className="px-4 py-2 border border-white/20 text-[10px] uppercase tracking-[0.4em] font-bold text-cream/60">
            + Colección 2025
          </div>
        </motion.div>
        
        {/* Title */}
        <motion.h1 
          variants={itemVariants} 
          className="text-6xl md:text-7xl lg:text-[110px] leading-[1] lg:leading-[0.95] font-display font-medium mb-6 lg:mb-10 tracking-tight"
        >
          Plantas que <br /> 
          <span className="text-copper italic font-light lowercase">transforman</span> <br /> 
          espacios
        </motion.h1>
        
        {/* Description */}
        <motion.p 
          variants={itemVariants}
          className="text-cream/60 font-sans text-base lg:text-lg max-w-lg mb-10 lg:mb-14 leading-relaxed tracking-wide"
        >
          Especies únicas, cuidadas con amor. Traé la naturaleza a tu hogar con plantas seleccionadas por expertos botánicos.
        </motion.p>
        
        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 lg:gap-6 mt-8 lg:mt-0">
          <Link to="/shop" className="w-full sm:w-auto bg-copper text-cream px-12 py-5 font-sans font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-[#d18d59] transition-all transform hover:-translate-y-1 text-center">
            Ver Colección
          </Link>
          <Link to="/about" className="w-full sm:w-auto border border-white/30 text-cream px-12 py-5 font-sans font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-white/5 transition-all text-center">
            Nuestra Historia
          </Link>
        </motion.div>
      </motion.div>

      {/* Decorative elements from image (sidebar line) */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-32 bg-white/10 hidden md:block"></div>
      <div className="absolute right-12 bottom-12 w-[1px] h-24 bg-white/10 hidden md:block"></div>
    </section>
  );
};

export default Hero;

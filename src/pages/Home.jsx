import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Testimonials from '../components/Testimonials';
import Quiz from '../components/Quiz';
import { plants } from '../data/plants';

const Home = () => {
  // Show only first 4 plants for the home page showcase in one row
  const featuredPlants = plants.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      <section className="py-24 px-6 md:px-12 bg-cream text-center">
        <span className="text-terracotta font-sans text-[10px] font-bold uppercase tracking-[0.3em] mb-4 block underline underline-offset-[12px] decoration-sand/50 decoration-2">Descubre</span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-dark mb-12 md:mb-16 leading-tight">Nuevas Tendencias Verdes</h2>
        <ProductGrid plants={featuredPlants} columns={4} />
        
        <div className="mt-16 text-center">
          <Link to="/shop" className="inline-block border border-dark text-dark px-10 py-4 font-sans font-bold text-[10px] uppercase tracking-widest hover:bg-dark hover:text-cream transition-all">
            Ver Toda la Colección
          </Link>
        </div>
      </section>

      <Quiz />

      <Testimonials />
    </div>
  );
};

export default Home;

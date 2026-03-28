import React, { useState } from 'react';
import { Sparkles, RefreshCcw, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const questions = [
  {
    question: "¿Cuánta luz tiene tu espacio?",
    options: [
      { id: 'bright', text: 'Luz brillante y directa', emoji: '☀️' },
      { id: 'indirect', text: 'Luz indirecta', emoji: '⛅' },
      { id: 'low', text: 'Poca luz', emoji: '🌑' },
    ]
  },
  {
    question: "¿Cada cuánto te gustaría regar?",
    options: [
      { id: 'frequent', text: 'Frecuentemente', emoji: '🚿' },
      { id: 'weekly', text: 'Una vez por semana', emoji: '💧' },
      { id: 'rare', text: 'Raramente', emoji: '🌵' },
    ]
  },
  {
    question: "¿Cuál es tu experiencia?",
    options: [
      { id: 'beginner', text: 'Principiante total', emoji: '🌱' },
      { id: 'some', text: 'Algo de experiencia', emoji: '🌿' },
      { id: 'expert', text: 'Experto botánico', emoji: '🌳' },
    ]
  }
];

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleOptionSelect = (optionId) => {
    const newAnswers = [...answers, optionId];
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setIsFinished(false);
  };

  const getRecommendation = () => {
    if (answers[0] === 'low') return { name: 'Pothos Njoy', desc: 'La planta colgante más resistente para rincones con poca luz.' };
    if (answers[0] === 'bright' && answers[1] === 'rare') return { name: 'Echeveria Lola', desc: 'Una suculenta impresionante que ama el sol y necesita muy poca agua.' };
    return { name: 'Monstera Albo', desc: 'Una obra de arte rara para quienes tienen un lugar con luz brillante indirecta y mucho amor por las plantas.' };
  };

  return (
    <section className="bg-dark text-cream py-24 px-6 md:px-12 flex flex-col items-center overflow-hidden">
      <div className="max-w-4xl w-full">
        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div 
              key={currentStep}
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -40, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <div className="text-center mb-16">
                <span className="text-terracotta font-sans text-xs font-bold uppercase tracking-[0.2em] mb-4 block">Buscador de Plantas</span>
                <h2 className="text-5xl font-display font-medium mb-12">¿Cuál es la planta ideal para ti?</h2>
                
                {/* Progress Dots */}
                <div className="flex items-center justify-center gap-3">
                  {questions.map((_, idx) => (
                    <div 
                      key={idx} 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx <= currentStep ? 'w-8 bg-terracotta' : 'w-2 bg-muted/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-12">
                <p className="text-center text-2xl font-display italic text-sand mb-12">
                  "{questions[currentStep].question}"
                </p>
                
                <motion.div 
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.08 } }
                  }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {questions[currentStep].options.map((option) => (
                    <motion.button
                      key={option.id}
                      variants={{
                        hidden: { y: 20, opacity: 0 },
                        visible: { y: 0, opacity: 1 }
                      }}
                      onClick={() => handleOptionSelect(option.id)}
                      className="p-10 bg-muted/10 border border-muted/20 hover:border-terracotta hover:bg-muted/20 transition-all flex flex-col items-center gap-6 group"
                    >
                      <span className="text-5xl group-hover:scale-125 transition-transform">{option.emoji}</span>
                      <span className="font-sans font-bold text-xs uppercase tracking-widest">{option.text}</span>
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center flex flex-col items-center"
            >
              <motion.div
                initial={{ rotate: -20, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
              >
                <Sparkles className="text-terracotta w-16 h-16 mb-8" />
              </motion.div>
              <h2 className="text-5xl font-display mb-8">¡Encontramos tu pareja ideal!</h2>
              
              <div className="bg-muted/10 p-12 mb-12 border border-muted/20 max-w-xl">
                <h3 className="text-4xl font-display text-sand mb-4">{getRecommendation().name}</h3>
                <p className="text-cream/70 font-sans leading-relaxed text-lg mb-8 uppercase text-[10px] tracking-widest text-center">
                  {getRecommendation().desc}
                </p>
                <Link 
                  to={getRecommendation().name === 'Pothos Njoy' ? '/shop' : `/product/${getRecommendation().name === 'Echeveria Lola' ? 8 : 1}`}
                  className="bg-terracotta text-cream px-10 py-4 font-sans font-bold text-xs uppercase tracking-widest flex items-center gap-3 mx-auto hover:bg-cream hover:text-dark transition-colors shadow-2xl w-fit"
                >
                  Ver Detalles <ArrowRight size={16} />
                </Link>
              </div>

              <button 
                onClick={resetQuiz}
                className="flex items-center gap-2 text-muted hover:text-cream transition-colors font-sans font-bold text-xs uppercase tracking-widest"
              >
                <RefreshCcw size={14} /> Intentar de nuevo
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Quiz;

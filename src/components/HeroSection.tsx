import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Leaf, Droplets, Sun, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

import hero1 from '@/assets/hero-1.jpg';
import hero2 from '@/assets/hero-2.jpg';
import hero3 from '@/assets/hero-3.jpg';

const slides = [hero1, hero2, hero3];

const HeroSection = () => {
  const { t, dir } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen overflow-hidden" dir={dir}>
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img
            src={slides[currentSlide]}
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/70 to-background/95" />
        </motion.div>
      </AnimatePresence>

      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 geometric-pattern opacity-50" />
      
      {/* Luxury Gold Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-gold opacity-60" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-gold opacity-60" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 min-h-screen flex items-center">
        <div className="max-w-5xl mx-auto text-center pt-20">
          {/* Floating Icons */}
          <motion.div
            className="flex justify-center gap-8 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-16 h-16 bg-gradient-gold backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-gold"
            >
              <Leaf className="w-8 h-8 text-primary-foreground" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              className="w-16 h-16 bg-gradient-gold backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-gold"
            >
              <Droplets className="w-8 h-8 text-primary-foreground" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              className="w-16 h-16 bg-gradient-gold backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-gold"
            >
              <Sun className="w-8 h-8 text-primary-foreground" />
            </motion.div>
          </motion.div>

          {/* Sparkle Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="flex justify-center mb-4"
          >
            <Sparkles className="w-8 h-8 text-primary animate-pulse-gold" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            <span className="text-gradient-gold">{t('hero.title')}</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-2xl md:text-4xl font-semibold text-foreground mb-4"
          >
            {t('hero.subtitle')}
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            {t('hero.description')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-gold hover:opacity-90 text-primary-foreground text-lg px-10 py-7 shadow-gold animate-glow font-bold rounded-xl transition-all duration-300 hover:scale-105"
            >
              {t('hero.cta')}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('services')}
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-10 py-7 backdrop-blur-sm font-bold rounded-xl transition-all duration-300 hover:scale-105"
            >
              {t('hero.cta2')}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <button
          onClick={prevSlide}
          className="w-14 h-14 rounded-full bg-card/80 backdrop-blur-sm hover:bg-primary transition-colors flex items-center justify-center border border-primary/30 group"
        >
          {dir === 'rtl' ? (
            <ChevronRight className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
          ) : (
            <ChevronLeft className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
          )}
        </button>
        
        <div className="flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-gradient-gold w-10 shadow-gold'
                  : 'bg-muted w-3 hover:bg-primary/50'
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="w-14 h-14 rounded-full bg-card/80 backdrop-blur-sm hover:bg-primary transition-colors flex items-center justify-center border border-primary/30 group"
        >
          {dir === 'rtl' ? (
            <ChevronLeft className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
          ) : (
            <ChevronRight className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
          )}
        </button>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-28 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
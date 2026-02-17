import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Scissors, Palette, Droplets, Settings, Flower, Lightbulb, ArrowRight, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesSection = () => {
  const { t, dir, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    { icon: Scissors, title: 'services.lawn', desc: 'services.lawn.desc' },
    { icon: Palette, title: 'services.design', desc: 'services.design.desc' },
    { icon: Droplets, title: 'services.irrigation', desc: 'services.irrigation.desc' },
    { icon: Settings, title: 'services.maintenance', desc: 'services.maintenance.desc' },
    { icon: Flower, title: 'services.planting', desc: 'services.planting.desc' },
    { icon: Lightbulb, title: 'services.lighting', desc: 'services.lighting.desc' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 bg-card relative overflow-hidden" dir={dir}>
      {/* Background Pattern */}
      <div className="absolute inset-0 geometric-pattern opacity-30" />
      
      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4 border border-primary/20">
            {t('services.title')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            {t('services.subtitle')}
          </h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group relative bg-gradient-card p-8 rounded-3xl shadow-card border border-border hover:border-primary/50 transition-all duration-500 overflow-hidden"
            >
              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon */}
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-gold rounded-2xl flex items-center justify-center mb-6 shadow-gold group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {t(service.title)}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t(service.desc)}
                </p>

                {/* Arrow Link */}
                <button
                  onClick={scrollToContact}
                  className="flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                >
                  <span>{language === 'ar' ? 'اطلب الخدمة' : 'Request Service'}</span>
                  {dir === 'rtl' ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Corner Decoration */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors" />
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-16"
        >
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="bg-gradient-gold hover:opacity-90 shadow-gold text-lg px-10 py-7 font-bold rounded-xl transition-all duration-300 hover:scale-105"
          >
            {t('hero.cta')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
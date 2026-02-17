import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Award, Users, BadgeDollarSign, HeadphonesIcon, CheckCircle } from 'lucide-react';

const FeaturesSection = () => {
  const { t, dir, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    { 
      icon: Award, 
      title: 'features.quality', 
      desc: 'features.quality.desc',
    },
    { 
      icon: Users, 
      title: 'features.team', 
      desc: 'features.team.desc',
    },
    { 
      icon: BadgeDollarSign, 
      title: 'features.price', 
      desc: 'features.price.desc',
    },
    { 
      icon: HeadphonesIcon, 
      title: 'features.support', 
      desc: 'features.support.desc',
    },
  ];

  const benefits = language === 'ar' 
    ? ['خدمة العملاء على مدار الساعة', 'ضمان الجودة', 'أسعار شفافة', 'فريق محترف', 'معدات حديثة', 'نتائج مضمونة']
    : ['24/7 Customer Service', 'Quality Guarantee', 'Transparent Pricing', 'Professional Team', 'Modern Equipment', 'Guaranteed Results'];

  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden" dir={dir}>
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute inset-0 geometric-pattern opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4 border border-primary/20">
            {t('features.title')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            {t('features.subtitle')}
          </h2>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              className="text-center group"
            >
              {/* Icon Circle */}
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-gold p-1 shadow-gold group-hover:shadow-glow transition-shadow">
                <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                  <feature.icon className="w-10 h-10 text-primary" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {t(feature.title)}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {t(feature.desc)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-gradient-card rounded-3xl p-8 md:p-12 shadow-gold overflow-hidden relative border border-primary/30"
        >
          {/* Pattern Overlay */}
          <div className="absolute inset-0 geometric-pattern opacity-30" />
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gradient-gold text-center mb-8">
              {language === 'ar' ? 'ما يميّزنا عن غيرنا' : 'What Sets Us Apart'}
            </h3>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center gap-3 bg-background/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-primary/20"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
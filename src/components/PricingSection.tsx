import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Check, Star, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PricingSection = () => {
  const { t, dir, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const plans = [
    {
      name: 'pricing.basic',
      price: 'num.299',
      features: ['pricing.feature1', 'pricing.feature2', 'pricing.feature3'],
      featured: false,
      icon: null,
    },
    {
      name: 'pricing.premium',
      price: 'num.499',
      features: ['pricing.feature1', 'pricing.feature2', 'pricing.feature3', 'pricing.feature4', 'pricing.feature5', 'pricing.feature6'],
      featured: true,
      icon: Crown,
    },
    {
      name: 'pricing.vip',
      price: 'num.799',
      features: ['pricing.feature1', 'pricing.feature2', 'pricing.feature3', 'pricing.feature4', 'pricing.feature5', 'pricing.feature6', 'pricing.feature7', 'pricing.feature8'],
      featured: false,
      icon: Star,
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-24 bg-background relative overflow-hidden" dir={dir}>
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />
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
            {t('pricing.title')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            {t('pricing.subtitle')}
          </h2>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className={`relative rounded-3xl p-8 transition-all duration-300 ${
                plan.featured
                  ? 'bg-gradient-card border-2 border-primary shadow-gold scale-105 z-10'
                  : 'bg-card border border-border shadow-card hover:border-primary/50'
              }`}
            >
              {/* Featured Badge */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-gold rounded-full flex items-center gap-2 shadow-gold">
                  <Crown className="w-4 h-4 text-primary-foreground" />
                  <span className="text-sm font-bold text-primary-foreground">
                    {language === 'ar' ? 'الأكثر شيوعاً' : 'Most Popular'}
                  </span>
                </div>
              )}

              {/* Plan Icon for VIP */}
              {plan.icon && !plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-card rounded-full flex items-center justify-center border border-primary shadow-gold">
                  <plan.icon className="w-5 h-5 text-primary" />
                </div>
              )}

              {/* Plan Name */}
              <h3 className={`text-2xl font-bold mb-4 mt-2 ${plan.featured ? 'text-primary' : 'text-foreground'}`}>
                {t(plan.name)}
              </h3>

              {/* Price */}
              <div className="mb-6">
                <span className={`text-5xl font-bold ${plan.featured ? 'text-gradient-gold' : 'text-primary'}`}>
                  {t(plan.price)}
                </span>
                <span className="text-lg text-muted-foreground">
                  {' '}{t('pricing.currency')} / {t('pricing.monthly')}
                </span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      plan.featured ? 'bg-primary/20' : 'bg-primary/10'
                    }`}>
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground">
                      {t(feature)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                onClick={scrollToContact}
                className={`w-full py-7 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-105 ${
                  plan.featured
                    ? 'bg-gradient-gold hover:opacity-90 text-primary-foreground shadow-gold'
                    : 'bg-card border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground'
                }`}
              >
                {t('pricing.cta')}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
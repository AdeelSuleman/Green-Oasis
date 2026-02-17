import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Users, Award, Briefcase, Clock } from 'lucide-react';

import gallery1 from '@/assets/gallery-1.jpg';

const AboutSection = () => {
  const { t, dir, toArabicNumerals } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { icon: Clock, value: 15, label: 'about.experience', numKey: 'num.15' },
    { icon: Briefcase, value: 500, label: 'about.projects', numKey: 'num.500' },
    { icon: Users, value: 1000, label: 'about.clients', numKey: 'num.1000' },
    { icon: Award, value: 25, label: 'about.team', numKey: 'num.25' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden" dir={dir}>
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      <div className="absolute inset-0 geometric-pattern opacity-20" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Image Side */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative z-10">
              <img
                src={gallery1}
                alt="About Us"
                className="rounded-3xl shadow-gold w-full object-cover aspect-[4/3] border border-primary/20"
              />
              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -bottom-8 -right-8 lg:right-auto lg:-left-8 bg-gradient-card p-6 rounded-2xl shadow-gold border border-primary/30"
              >
                <div className="text-4xl font-bold text-gradient-gold mb-1">
                  {t('num.15')}+
                </div>
                <div className="text-muted-foreground font-medium">
                  {t('about.experience')}
                </div>
              </motion.div>
            </div>
            {/* Decorative Frame */}
            <div className="absolute inset-4 border-2 border-primary/30 rounded-3xl -z-10 transform translate-x-4 translate-y-4" />
          </motion.div>

          {/* Content Side */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <motion.span
                variants={itemVariants}
                className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4 border border-primary/20"
              >
                {t('about.subtitle')}
              </motion.span>
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold text-foreground mb-6"
              >
                {t('about.title')}
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                {t('about.description')}
              </motion.p>
            </div>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-gradient-card p-6 rounded-2xl shadow-card border border-border group hover:border-primary/50 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-gradient-gold rounded-xl flex items-center justify-center mb-4 shadow-gold group-hover:scale-110 transition-transform">
                    <stat.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-gradient-gold mb-1">
                    {t(stat.numKey)}+
                  </div>
                  <div className="text-muted-foreground text-sm">
                    {t(stat.label)}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
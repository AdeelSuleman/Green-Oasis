import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

import before1 from '@/assets/before-1.jpg';
import after1 from '@/assets/after-1.jpg';
import before2 from '@/assets/before-2.jpg';
import after2 from '@/assets/after-2.jpg';
import before3 from '@/assets/before-3.jpg';
import after3 from '@/assets/after-3.jpg';

interface Project {
  id: number;
  before: string;
  after: string;
  locationKey: string;
}

const projects: Project[] = [
  {
    id: 1,
    before: before1,
    after: after1,
    locationKey: 'beforeAfter.location1',
  },
  {
    id: 2,
    before: before2,
    after: after2,
    locationKey: 'beforeAfter.location2',
  },
  {
    id: 3,
    before: before3,
    after: after3,
    locationKey: 'beforeAfter.location3',
  },
];

const BeforeAfterCard = ({ project }: { project: Project }) => {
  const { t, dir } = useLanguage();
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100);
    setSliderPosition(percentage);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card rounded-2xl overflow-hidden shadow-luxury border border-primary/20"
    >
      {/* Before/After Image Container */}
      <div
        className="relative w-full aspect-[4/3] cursor-ew-resize select-none overflow-hidden"
        onMouseMove={handleMove}
        onTouchMove={handleMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        {/* After Image (Bottom Layer) */}
        <img
          src={project.after}
          alt="After"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Before Image (Top Layer with Clip) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={project.before}
            alt="Before"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Slider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-primary shadow-gold z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center shadow-gold cursor-grab active:cursor-grabbing">
            <div className="flex items-center gap-0.5">
              <ChevronLeft className="w-4 h-4 text-primary-foreground" />
              <ChevronRight className="w-4 h-4 text-primary-foreground" />
            </div>
          </div>
        </div>

        {/* Before Label */}
        <div className="absolute bottom-4 left-4 bg-charcoal/80 backdrop-blur-sm px-4 py-2 rounded-lg">
          <span className="text-white font-bold text-sm">{t('beforeAfter.before')}</span>
        </div>

        {/* After Label */}
        <div className="absolute bottom-4 right-4 bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-lg">
          <span className="text-primary-foreground font-bold text-sm">{t('beforeAfter.after')}</span>
        </div>
      </div>

      {/* Location */}
      <div className="p-5 flex items-center gap-3" dir={dir}>
        <div className="w-10 h-10 rounded-full bg-gradient-gold flex items-center justify-center">
          <MapPin className="w-5 h-5 text-primary-foreground" />
        </div>
        <span className="text-foreground font-semibold">{t(project.locationKey)}</span>
      </div>
    </motion.div>
  );
};

const BeforeAfterSection = () => {
  const { t, dir } = useLanguage();

  return (
    <section id="before-after" className="py-24 bg-background relative overflow-hidden" dir={dir}>
      {/* Background Pattern */}
      <div className="absolute inset-0 geometric-pattern opacity-30" />
      
      {/* Gold Lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-gold opacity-40" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-gold opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient-gold mb-4">
            {t('beforeAfter.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-gold mx-auto rounded-full mb-6" />
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('beforeAfter.subtitle')}
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <BeforeAfterCard key={project.id} project={project} />
          ))}
        </div>

        {/* Instruction */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-muted-foreground mt-8 text-sm"
        >
          {t('beforeAfter.instruction')}
        </motion.p>
      </div>
    </section>
  );
};

export default BeforeAfterSection;

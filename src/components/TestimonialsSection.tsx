import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const { t, dir, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = language === 'ar' ? [
    {
      name: 'أحمد العتيبي',
      role: 'مالك فيلا في حي الملقا',
      content: 'خدمة ممتازة واحترافية عالية. لقد حوّلوا حديقتي إلى واحة خضراء رائعة. أوصي بهم بشدة لكل من يبحث عن خدمات تنسيق الحدائق.',
      rating: 5,
    },
    {
      name: 'محمد السالم',
      role: 'مدير شركة عقارية',
      content: 'تعاملنا معهم في عدة مشاريع وكانت النتائج مبهرة في كل مرة. فريق محترف وأسعار معقولة.',
      rating: 5,
    },
    {
      name: 'خالد الشمري',
      role: 'مالك قصر في حي النرجس',
      content: 'أفضل شركة تعاملت معها في مجال تنسيق الحدائق. الصيانة الدورية ممتازة والفريق متعاون جدًا.',
      rating: 5,
    },
  ] : [
    {
      name: 'Ahmed Al-Otaibi',
      role: 'Villa Owner in Al-Malqa',
      content: 'Excellent and highly professional service. They transformed my garden into a beautiful green oasis. I highly recommend them to anyone looking for landscaping services.',
      rating: 5,
    },
    {
      name: 'Mohammed Al-Salem',
      role: 'Real Estate Company Manager',
      content: 'We worked with them on several projects and the results were impressive every time. Professional team and reasonable prices.',
      rating: 5,
    },
    {
      name: 'Khaled Al-Shammari',
      role: 'Palace Owner in Al-Narjis',
      content: 'The best company I have dealt with in landscaping. Regular maintenance is excellent and the team is very cooperative.',
      rating: 5,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-gradient-card relative overflow-hidden" dir={dir}>
      {/* Pattern Overlay */}
      <div className="absolute inset-0 geometric-pattern opacity-30" />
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
            {t('testimonials.title')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            {t('testimonials.subtitle')}
          </h2>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-background/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-primary/30 shadow-gold"
          >
            {/* Quote Icon */}
            <div className="w-16 h-16 bg-gradient-gold rounded-2xl flex items-center justify-center mb-8 mx-auto shadow-gold">
              <Quote className="w-8 h-8 text-primary-foreground" />
            </div>

            {/* Content */}
            <p className="text-xl md:text-2xl text-foreground text-center leading-relaxed mb-8">
              "{testimonials[activeIndex].content}"
            </p>

            {/* Rating */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-primary fill-current" />
              ))}
            </div>

            {/* Author */}
            <div className="text-center">
              <h4 className="text-xl font-bold text-gradient-gold mb-1">
                {testimonials[activeIndex].name}
              </h4>
              <p className="text-muted-foreground">
                {testimonials[activeIndex].role}
              </p>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-14 h-14 rounded-xl bg-card hover:bg-primary transition-colors flex items-center justify-center border border-primary/30 group"
            >
              {dir === 'rtl' ? (
                <ChevronRight className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              ) : (
                <ChevronLeft className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              )}
            </button>

            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-gradient-gold w-10 shadow-gold'
                      : 'bg-muted w-3 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-14 h-14 rounded-xl bg-card hover:bg-primary transition-colors flex items-center justify-center border border-primary/30 group"
            >
              {dir === 'rtl' ? (
                <ChevronLeft className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              ) : (
                <ChevronRight className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
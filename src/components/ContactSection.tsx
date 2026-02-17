import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';

const ContactSection = () => {
  const { t, dir, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const contactInfo = [
    { icon: MapPin, label: 'contact.address', value: 'contact.address.value' },
    { icon: Phone, label: 'contact.phone', value: 'contact.phone.value' },
    { icon: Mail, label: 'contact.email.value', isEmail: true },
    { icon: Clock, label: 'contact.hours', value: 'contact.hours.value' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke('send-booking-email', {
        body: formData,
      });

      if (error) throw error;

      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Booking error:', err);
      // Fallback: try direct insert
      try {
        await supabase.from('bookings').insert(formData);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
      } catch {
        alert(language === 'ar' ? 'حدث خطأ، حاول مرة أخرى' : 'An error occurred, please try again');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:0114567890';
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:info@greenoasis.sa';
  };

  // Inline Thank You Message
  if (isSubmitted) {
    return (
      <section id="contact" className="py-24 bg-card relative overflow-hidden" dir={dir}>
        <div className="absolute inset-0 geometric-pattern opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-24 h-24 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-gold"
            >
              <CheckCircle className="w-12 h-12 text-primary-foreground" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {language === 'ar' ? 'شكراً لك! 🎉' : 'Thank You! 🎉'}
            </h2>
            <p className="text-xl text-muted-foreground mb-4">
              {language === 'ar'
                ? 'تم حجز موعدك بنجاح! سنتواصل معك قريباً.'
                : 'Your appointment has been booked successfully! We will contact you soon.'}
            </p>
            <p className="text-muted-foreground mb-8">
              {language === 'ar'
                ? 'تم إرسال تأكيد إلى بريدك الإلكتروني.'
                : 'A confirmation has been sent to your email.'}
            </p>
            <Button
              onClick={() => setIsSubmitted(false)}
              className="bg-gradient-gold hover:opacity-90 text-primary-foreground shadow-gold h-14 px-8 text-lg font-bold rounded-xl"
            >
              {language === 'ar' ? 'إرسال رسالة أخرى' : 'Send Another Message'}
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-card relative overflow-hidden" dir={dir}>
      <div className="absolute inset-0 geometric-pattern opacity-30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-6 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-4 border border-primary/20">
            {t('contact.title')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            {t('contact.subtitle')}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? 50 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-gradient-card rounded-3xl p-8 shadow-card border border-border"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    {t('contact.name')}
                  </label>
                  <Input
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background border-border focus:border-primary h-14 rounded-xl"
                    placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-foreground mb-2">
                    {t('contact.email')}
                  </label>
                  <Input
                    type="email"
                    required
                    maxLength={255}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-background border-border focus:border-primary h-14 rounded-xl"
                    placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-foreground mb-2">
                  {t('contact.phone')}
                </label>
                <Input
                  type="tel"
                  required
                  maxLength={20}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-background border-border focus:border-primary h-14 rounded-xl"
                  placeholder={language === 'ar' ? '٠٥xxxxxxxx' : '05xxxxxxxx'}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-foreground mb-2">
                  {t('contact.message')}
                </label>
                <Textarea
                  required
                  maxLength={2000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background border-border focus:border-primary min-h-[150px] rounded-xl"
                  placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-gradient-gold hover:opacity-90 text-primary-foreground shadow-gold h-16 text-lg font-bold rounded-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                    />
                    {language === 'ar' ? 'جاري الإرسال...' : 'Sending...'}
                  </span>
                ) : (
                  <>
                    <Send className="w-5 h-5 me-2" />
                    {t('contact.send')}
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: dir === 'rtl' ? -50 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.6 + index * 0.1 }}
                onClick={info.icon === Phone ? handlePhoneClick : info.isEmail ? handleEmailClick : undefined}
                className={`flex items-start gap-4 bg-gradient-card rounded-2xl p-6 shadow-card border border-border hover:border-primary/50 transition-all duration-300 group ${
                  info.icon === Phone || info.isEmail ? 'cursor-pointer' : ''
                }`}
              >
                <div className="w-14 h-14 bg-gradient-gold rounded-xl flex items-center justify-center shadow-gold flex-shrink-0 group-hover:scale-110 transition-transform">
                  <info.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground mb-1">
                    {info.isEmail ? t('contact.email') : t(info.label)}
                  </h4>
                  <p className="text-muted-foreground group-hover:text-primary transition-colors">
                    {info.isEmail ? 'info@greenoasis.sa' : t(info.value)}
                  </p>
                </div>
              </motion.div>
            ))}

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
              className="bg-gradient-card rounded-2xl p-8 text-center shadow-card border border-primary/30 relative overflow-hidden"
            >
              <div className="absolute inset-0 geometric-pattern opacity-20" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-gold rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-gold">
                  <MapPin className="w-8 h-8 text-primary-foreground" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">
                  {language === 'ar' ? 'موقعنا' : 'Our Location'}
                </h4>
                <p className="text-muted-foreground">
                  {language === 'ar' ? 'حي الملقا، الرياض' : 'Al-Malqa District, Riyadh'}
                </p>
                <Button
                  onClick={() => window.open('https://maps.google.com/?q=Al+Malqa,+Riyadh', '_blank')}
                  className="mt-4 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground border border-primary/30 font-bold rounded-xl"
                >
                  {language === 'ar' ? 'افتح في خرائط جوجل' : 'Open in Google Maps'}
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

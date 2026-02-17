import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  toArabicNumerals: (num: number | string) => string;
  dir: 'rtl' | 'ltr';
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    // Navbar
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.gallery': 'معرض الأعمال',
    'nav.pricing': 'الأسعار',
    'nav.contact': 'تواصل معنا',
    'nav.language': 'اللغة',
    
    // Hero
    'hero.title': 'واحة الخضراء',
    'hero.subtitle': 'نحوّل حديقتك إلى جنة خضراء',
    'hero.description': 'متخصصون في تنسيق الحدائق والعناية بالمساحات الخضراء في الرياض',
    'hero.cta': 'احصل على عرض سعر مجاني',
    'hero.cta2': 'استعرض خدماتنا',
    
    // About
    'about.title': 'من نحن',
    'about.subtitle': 'أكثر من ١٥ عامًا من الخبرة',
    'about.description': 'نحن فريق متخصص في تنسيق الحدائق والعناية بالمساحات الخضراء. نقدم خدمات متكاملة تشمل التصميم والتنفيذ والصيانة الدورية.',
    'about.experience': 'عامًا من الخبرة',
    'about.projects': 'مشروعًا منجزًا',
    'about.clients': 'عميل راضٍ',
    'about.team': 'فنيًا متخصصًا',
    
    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'حلول متكاملة لحديقتك',
    'services.lawn': 'قص العشب والتشذيب',
    'services.lawn.desc': 'خدمة قص احترافية للعشب مع الحفاظ على صحة النباتات',
    'services.design': 'تصميم الحدائق',
    'services.design.desc': 'تصاميم عصرية تجمع بين الجمال والوظيفية',
    'services.irrigation': 'شبكات الري',
    'services.irrigation.desc': 'تركيب وصيانة أنظمة ري ذكية موفرة للمياه',
    'services.maintenance': 'الصيانة الدورية',
    'services.maintenance.desc': 'برامج صيانة شاملة للحفاظ على جمال حديقتك',
    'services.planting': 'زراعة النباتات',
    'services.planting.desc': 'اختيار وزراعة نباتات ملائمة للمناخ المحلي',
    'services.lighting': 'إضاءة الحدائق',
    'services.lighting.desc': 'أنظمة إضاءة حديثة لإبراز جمال حديقتك ليلاً',
    
    // Features
    'features.title': 'لماذا تختارنا',
    'features.subtitle': 'نتميز بالجودة والاحترافية',
    'features.quality': 'جودة عالية',
    'features.quality.desc': 'نستخدم أفضل المواد والمعدات لتحقيق نتائج مثالية',
    'features.team': 'فريق محترف',
    'features.team.desc': 'فريقنا مدرب على أعلى المستويات وذو خبرة واسعة',
    'features.price': 'أسعار تنافسية',
    'features.price.desc': 'نقدم أفضل قيمة مقابل المال في السوق',
    'features.support': 'دعم متواصل',
    'features.support.desc': 'نحن متاحون دائمًا للإجابة على استفساراتكم',
    
    // Before After
    'beforeAfter.title': 'أحدث مشاريعنا',
    'beforeAfter.subtitle': 'شاهد التحول المذهل قبل وبعد',
    'beforeAfter.before': 'قبل',
    'beforeAfter.after': 'بعد',
    'beforeAfter.location1': 'فيلا سكنية - حي الملقا',
    'beforeAfter.location2': 'مجمع تجاري - حي العليا',
    'beforeAfter.location3': 'مكاتب إدارية - طريق الملك فهد',
    'beforeAfter.instruction': 'اسحب المؤشر لمشاهدة الفرق',
    
    // Gallery
    'gallery.title': 'معرض أعمالنا',
    'gallery.subtitle': 'نماذج من مشاريعنا المتميزة',
    
    // Pricing
    'pricing.title': 'باقات الأسعار',
    'pricing.subtitle': 'اختر الباقة المناسبة لاحتياجاتك',
    'pricing.basic': 'الباقة الأساسية',
    'pricing.premium': 'الباقة المميزة',
    'pricing.vip': 'الباقة الفاخرة',
    'pricing.monthly': 'شهريًا',
    'pricing.feature1': 'قص العشب أسبوعيًا',
    'pricing.feature2': 'تشذيب الأشجار',
    'pricing.feature3': 'إزالة الأعشاب الضارة',
    'pricing.feature4': 'التسميد الموسمي',
    'pricing.feature5': 'صيانة شبكة الري',
    'pricing.feature6': 'استشارات مجانية',
    'pricing.feature7': 'أولوية في المواعيد',
    'pricing.feature8': 'خدمة على مدار الساعة',
    'pricing.cta': 'اشترك الآن',
    'pricing.currency': 'ريال',
    
    // Testimonials
    'testimonials.title': 'آراء عملائنا',
    'testimonials.subtitle': 'ماذا يقول عملاؤنا عنّا',
    
    // Contact
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'نحن هنا لمساعدتك',
    'contact.name': 'الاسم الكامل',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'رقم الهاتف',
    'contact.message': 'رسالتك',
    'contact.send': 'إرسال الرسالة',
    'contact.address': 'العنوان',
    'contact.address.value': 'حي الملقا، شارع الأمير محمد بن سلمان، الرياض',
    'contact.phone.value': '٠١١٤٥٦٧٨٩٠',
    'contact.email.value': 'info@greenoasis.sa',
    'contact.hours': 'ساعات العمل',
    'contact.hours.value': 'السبت - الخميس: ٨ صباحًا - ٦ مساءً',
    
    // Footer
    'footer.description': 'واحة الخضراء - شريككم الموثوق في تنسيق الحدائق والعناية بالمساحات الخضراء في الرياض',
    'footer.links': 'روابط سريعة',
    'footer.contact': 'معلومات التواصل',
    'footer.social': 'تابعونا',
    'footer.rights': 'جميع الحقوق محفوظة',
    
    // Numbers
    'num.15': '١٥',
    'num.500': '٥٠٠',
    'num.1000': '١٠٠٠',
    'num.25': '٢٥',
    'num.299': '٢٩٩',
    'num.499': '٤٩٩',
    'num.799': '٧٩٩',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',
    'nav.language': 'Language',
    
    // Hero
    'hero.title': 'Green Oasis',
    'hero.subtitle': 'Transform Your Garden Into Paradise',
    'hero.description': 'Expert lawn care and landscaping services in Riyadh',
    'hero.cta': 'Get Free Quote',
    'hero.cta2': 'Explore Services',
    
    // About
    'about.title': 'About Us',
    'about.subtitle': 'Over 15 Years of Experience',
    'about.description': 'We are a specialized team in landscaping and green space care. We provide integrated services including design, implementation, and regular maintenance.',
    'about.experience': 'Years Experience',
    'about.projects': 'Projects Done',
    'about.clients': 'Happy Clients',
    'about.team': 'Expert Team',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Complete Solutions for Your Garden',
    'services.lawn': 'Lawn Mowing & Trimming',
    'services.lawn.desc': 'Professional lawn cutting service while maintaining plant health',
    'services.design': 'Garden Design',
    'services.design.desc': 'Modern designs combining beauty and functionality',
    'services.irrigation': 'Irrigation Systems',
    'services.irrigation.desc': 'Installation and maintenance of smart water-saving irrigation systems',
    'services.maintenance': 'Regular Maintenance',
    'services.maintenance.desc': 'Comprehensive maintenance programs to keep your garden beautiful',
    'services.planting': 'Plant Installation',
    'services.planting.desc': 'Selection and planting of plants suitable for local climate',
    'services.lighting': 'Garden Lighting',
    'services.lighting.desc': 'Modern lighting systems to highlight your garden at night',
    
    // Features
    'features.title': 'Why Choose Us',
    'features.subtitle': 'We Excel in Quality and Professionalism',
    'features.quality': 'High Quality',
    'features.quality.desc': 'We use the best materials and equipment for perfect results',
    'features.team': 'Professional Team',
    'features.team.desc': 'Our team is trained at the highest levels with extensive experience',
    'features.price': 'Competitive Prices',
    'features.price.desc': 'We offer the best value for money in the market',
    'features.support': 'Continuous Support',
    'features.support.desc': 'We are always available to answer your inquiries',
    
    // Before After
    'beforeAfter.title': 'Our Latest Projects',
    'beforeAfter.subtitle': 'See the Amazing Transformation Before and After',
    'beforeAfter.before': 'Before',
    'beforeAfter.after': 'After',
    'beforeAfter.location1': 'Residential Villa - Al Malqa',
    'beforeAfter.location2': 'Commercial Complex - Al Olaya',
    'beforeAfter.location3': 'Corporate Offices - King Fahd Road',
    'beforeAfter.instruction': 'Drag the slider to see the difference',
    
    // Gallery
    'gallery.title': 'Our Portfolio',
    'gallery.subtitle': 'Samples of Our Distinguished Projects',
    
    // Pricing
    'pricing.title': 'Pricing Plans',
    'pricing.subtitle': 'Choose the Right Plan for Your Needs',
    'pricing.basic': 'Basic Plan',
    'pricing.premium': 'Premium Plan',
    'pricing.vip': 'VIP Plan',
    'pricing.monthly': 'Monthly',
    'pricing.feature1': 'Weekly Lawn Mowing',
    'pricing.feature2': 'Tree Trimming',
    'pricing.feature3': 'Weed Removal',
    'pricing.feature4': 'Seasonal Fertilizing',
    'pricing.feature5': 'Irrigation Maintenance',
    'pricing.feature6': 'Free Consultations',
    'pricing.feature7': 'Priority Scheduling',
    'pricing.feature8': '24/7 Service',
    'pricing.cta': 'Subscribe Now',
    'pricing.currency': 'SAR',
    
    // Testimonials
    'testimonials.title': 'Testimonials',
    'testimonials.subtitle': 'What Our Clients Say About Us',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We Are Here to Help',
    'contact.name': 'Full Name',
    'contact.email': 'Email Address',
    'contact.phone': 'Phone Number',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',
    'contact.address': 'Address',
    'contact.address.value': 'Al Malqa District, Prince Mohammed bin Salman St, Riyadh',
    'contact.phone.value': '0114567890',
    'contact.email.value': 'info@greenoasis.sa',
    'contact.hours': 'Working Hours',
    'contact.hours.value': 'Sat - Thu: 8 AM - 6 PM',
    
    // Footer
    'footer.description': 'Green Oasis - Your trusted partner in landscaping and green space care in Riyadh',
    'footer.links': 'Quick Links',
    'footer.contact': 'Contact Info',
    'footer.social': 'Follow Us',
    'footer.rights': 'All Rights Reserved',
    
    // Numbers
    'num.15': '15',
    'num.500': '500',
    'num.1000': '1000',
    'num.25': '25',
    'num.299': '299',
    'num.499': '499',
    'num.799': '799',
  }
};

const arabicNumerals: Record<string, string> = {
  '0': '٠', '1': '١', '2': '٢', '3': '٣', '4': '٤',
  '5': '٥', '6': '٦', '7': '٧', '8': '٨', '9': '٩'
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ar');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const toArabicNumerals = (num: number | string): string => {
    if (language === 'en') return String(num);
    return String(num).split('').map(char => arabicNumerals[char] || char).join('');
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toArabicNumerals, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

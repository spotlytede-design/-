
import React, { useState, useEffect } from 'react';
import type { Language, Content } from './types';
import { content as appContent } from './constants/content';
import Header from './components/Header';
import Hero from './components/Hero';
import ValueProps from './components/ValueProps';
import Services from './components/Services';
import FeaturedCourses from './components/FeaturedCourses';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import PricingTeaser from './components/PricingTeaser';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prevLang => prevLang === 'ar' ? 'en' : 'ar');
  };

  const currentContent: Content = appContent[lang];

  return (
    <div className="bg-deep-black text-white selection:bg-primary-orange selection:text-deep-black">
      <Header content={currentContent.header} toggleLanguage={toggleLanguage} lang={lang} />
      <main>
        <Hero content={currentContent.hero} />
        <ValueProps content={currentContent.valueProps} />
        <Services content={currentContent.services} />
        <FeaturedCourses content={currentContent.featuredCourses} />
        <Portfolio content={currentContent.portfolio} />
        <Testimonials content={currentContent.testimonials} />
        <PricingTeaser content={currentContent.pricingTeaser} />
      </main>
      <Footer content={currentContent.footer} />
      <WhatsAppButton content={currentContent.whatsapp} />
    </div>
  );
};

export default App;

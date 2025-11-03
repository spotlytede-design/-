
import React from 'react';
import type { HeroContent } from '../types';

interface HeroProps {
  content: HeroContent;
}

const Hero: React.FC<HeroProps> = ({ content }) => {
  return (
    <section className="relative bg-deep-black py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-neutral-light/10 [mask-image:linear-gradient(to_bottom,white_5%,transparent_80%)]"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
          {content.headline}
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-neutral-light">
          {content.subheadline}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#services" className="w-full sm:w-auto bg-primary-orange text-deep-black font-bold py-3 px-8 rounded-lg text-lg hover:bg-orange-600 transition-transform hover:scale-105 transform">
            {content.ctaPrimary}
          </a>
          <a href="#courses" className="w-full sm:w-auto bg-transparent border-2 border-electric-blue text-electric-blue font-bold py-3 px-8 rounded-lg text-lg hover:bg-electric-blue hover:text-white transition-colors">
            {content.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

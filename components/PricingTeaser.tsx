
import React from 'react';
import type { PricingTeaserContent } from '../types';

interface PricingTeaserProps {
  content: PricingTeaserContent;
}

const PricingTeaser: React.FC<PricingTeaserProps> = ({ content }) => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-deep-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary-orange to-orange-500 text-deep-black rounded-lg p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">{content.title}</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg">{content.description}</p>
          <div className="mt-8">
            <a href="#" className="inline-block bg-deep-black text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-800 transition-transform hover:scale-105 transform">
              {content.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingTeaser;


import React from 'react';
import type { PortfolioContent } from '../types';

interface PortfolioProps {
  content: PortfolioContent;
}

const Portfolio: React.FC<PortfolioProps> = ({ content }) => {
  return (
    <section id="portfolio" className="py-16 md:py-24 bg-deep-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{content.title}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.items.map((item, index) => (
            <div key={index} className="group relative overflow-hidden rounded-lg aspect-square">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-deep-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-sm font-semibold text-primary-orange">{item.category}</p>
                  <h3 className="text-xl font-bold text-white mt-1">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

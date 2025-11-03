
import React from 'react';
import type { ServicesContent } from '../types';

interface ServicesProps {
  content: ServicesContent;
}

const Services: React.FC<ServicesProps> = ({ content }) => {
  return (
    <section id="services" className="py-16 md:py-24 bg-deep-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{content.title}</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {content.services.map((service, index) => (
            <div key={index} className="group bg-gray-900/50 rounded-lg overflow-hidden shadow-lg hover:shadow-primary-orange/20 transition-all duration-300 transform hover:-translate-y-2 border border-neutral-light/10">
              <img className="h-48 w-full object-cover" src={service.image} alt={service.title} />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="mt-2 text-neutral-light">{service.description}</p>
                <a href="#" className="inline-block mt-4 font-semibold text-primary-orange group-hover:text-orange-400">
                  {service.linkText} &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

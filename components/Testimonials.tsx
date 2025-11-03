
import React from 'react';
import type { TestimonialsContent } from '../types';

interface TestimonialsProps {
  content: TestimonialsContent;
}

const Testimonials: React.FC<TestimonialsProps> = ({ content }) => {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{content.title}</h2>
        </div>
        <div className="grid gap-8 lg:grid-cols-3">
          {content.testimonials.map((testimonial, index) => (
            <div key={index} className="bg-deep-black p-8 rounded-xl shadow-lg border border-neutral-light/10">
              <p className="text-neutral-light italic">"{testimonial.quote}"</p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white">{testimonial.author}</div>
                  <div className="text-sm text-primary-orange">{testimonial.company}</div>
                </div>
                 <img className="h-8 object-contain brightness-0 invert" src={testimonial.logo} alt={`${testimonial.company} logo`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

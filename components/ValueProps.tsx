
import React from 'react';
import type { ValuePropsContent } from '../types';

interface ValuePropsProps {
  content: ValuePropsContent;
}

const ValueProps: React.FC<ValuePropsProps> = ({ content }) => {
  return (
    <section className="py-16 md:py-24 bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{content.title}</h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {content.props.map((prop, index) => (
            <div key={index} className="text-center p-6 bg-deep-black rounded-xl border border-neutral-light/10">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary-orange/10 text-primary-orange mx-auto">
                <prop.icon className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">{prop.title}</h3>
              <p className="mt-2 text-base text-neutral-light">{prop.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProps;

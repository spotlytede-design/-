
import React from 'react';
import type { FeaturedCoursesContent } from '../types';

interface FeaturedCoursesProps {
  content: FeaturedCoursesContent;
}

const FeaturedCourses: React.FC<FeaturedCoursesProps> = ({ content }) => {
  return (
    <section id="courses" className="py-16 md:py-24 bg-gray-900/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">{content.title}</h2>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {content.courses.map((course, index) => (
            <div key={index} className="bg-deep-black rounded-lg overflow-hidden shadow-lg transition-all duration-300 border border-neutral-light/10 flex flex-col">
              <img className="h-56 w-full object-cover" src={course.image} alt={course.title} />
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-white">{course.title}</h3>
                <p className="mt-2 text-neutral-light flex-grow">{course.pitch}</p>
                <a href="#" className="mt-6 w-full bg-electric-blue text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 transition-colors text-center">
                  {course.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;

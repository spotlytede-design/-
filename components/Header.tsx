
import React, { useState } from 'react';
import type { HeaderContent, Language } from '../types';
import { MenuIcon, XIcon } from './Icons';

interface HeaderProps {
  content: HeaderContent;
  toggleLanguage: () => void;
  lang: Language;
}

const Header: React.FC<HeaderProps> = ({ content, toggleLanguage, lang }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header id="home" className="bg-deep-black/80 backdrop-blur-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <a href="#home" className="text-2xl font-montserrat font-extrabold text-primary-orange">
              {content.logo}<span className="text-electric-blue">.</span>
            </a>
          </div>

          <div className="hidden md:block">
            <nav className="flex items-center space-x-4 rtl:space-x-reverse">
              {content.navLinks.map((link) => (
                <a key={link.text} href={link.href} className="text-neutral-light hover:text-primary-orange transition-colors px-3 py-2 rounded-md text-sm font-medium">
                  {link.text}
                </a>
              ))}
            </nav>
          </div>
          
          <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
             <button
              onClick={toggleLanguage}
              className="px-3 py-2 text-sm font-bold text-neutral-light border-2 border-neutral-light rounded-md hover:bg-neutral-light hover:text-deep-black transition-colors"
            >
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>
            <a href="#contact" className="bg-primary-orange text-deep-black font-bold py-2 px-4 rounded-md hover:bg-orange-600 transition-colors">
              {content.cta}
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleLanguage}
              className="p-2 text-sm font-bold text-neutral-light border-2 border-neutral-light rounded-md hover:bg-neutral-light hover:text-deep-black transition-colors me-2"
            >
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-neutral-light hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {content.navLinks.map((link) => (
              <a key={link.text} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-neutral-light hover:bg-gray-800 hover:text-white block px-3 py-2 rounded-md text-base font-medium text-center">
                {link.text}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="bg-primary-orange text-deep-black font-bold py-2 px-4 rounded-md hover:bg-orange-600 transition-colors block text-center mt-2">
              {content.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

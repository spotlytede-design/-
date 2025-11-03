
import React from 'react';
import type { FooterContent } from '../types';
import { FacebookIcon, InstagramIcon, WhatsAppIcon, LinkedinIcon } from './Icons';

interface FooterProps {
  content: FooterContent;
}

const Footer: React.FC<FooterProps> = ({ content }) => {
  return (
    <footer id="contact" className="bg-gray-900/50 text-neutral-light pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand & Social */}
          <div className="space-y-4">
             <a href="#home" className="text-2xl font-montserrat font-extrabold text-primary-orange">
              StudioX<span className="text-electric-blue">.</span>
            </a>
            <p className="text-sm">{content.microcopy}</p>
            <div className="pt-2">
              <h4 className="font-bold text-white mb-2">{content.socials.title}</h4>
              <div className="flex space-x-4 rtl:space-x-reverse">
                <a href="#" className="text-neutral-light hover:text-primary-orange transition-colors"><FacebookIcon className="h-6 w-6" /></a>
                <a href="#" className="text-neutral-light hover:text-primary-orange transition-colors"><InstagramIcon className="h-6 w-6" /></a>
                <a href="#" className="text-neutral-light hover:text-primary-orange transition-colors"><LinkedinIcon className="h-6 w-6" /></a>
                <a href="#" className="text-neutral-light hover:text-primary-orange transition-colors"><WhatsAppIcon className="h-6 w-6" /></a>
              </div>
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-3">
            <h4 className="font-bold text-white">{content.contact.title}</h4>
            <p className="text-sm">{content.contact.address}</p>
            <p className="text-sm">{content.contact.phone}</p>
            <p className="text-sm">{content.contact.email}</p>
          </div>

          {/* Column 3: Sitemap */}
          <div className="space-y-3">
            <h4 className="font-bold text-white">{content.sitemap.title}</h4>
            <ul className="space-y-2">
              {content.sitemap.links.map(link => (
                <li key={link.text}><a href={link.href} className="text-sm hover:text-primary-orange transition-colors">{link.text}</a></li>
              ))}
            </ul>
          </div>
          
          {/* Column 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="font-bold text-white">{content.newsletter.title}</h4>
            <form className="flex flex-col sm:flex-row gap-2">
              <input type="email" placeholder={content.newsletter.placeholder} className="flex-grow bg-deep-black border border-neutral-light/20 rounded-md py-2 px-3 text-white placeholder-neutral-light/50 focus:outline-none focus:ring-2 focus:ring-primary-orange" />
              <button type="submit" className="bg-primary-orange text-deep-black font-bold py-2 px-4 rounded-md hover:bg-orange-600 transition-colors">{content.newsletter.cta}</button>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-neutral-light/10 text-center text-sm">
          <p>{content.copy}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

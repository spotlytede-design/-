
import React from 'react';
import type { WhatsAppContent } from '../types';
import { WhatsAppIcon } from './Icons';

interface WhatsAppButtonProps {
    content: WhatsAppContent;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ content }) => {
  return (
    <a
      href="https://wa.me/963999999999" // Replace with actual WhatsApp number
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 end-5 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-110 z-40"
      aria-label={content.tooltip}
    >
      <WhatsAppIcon className="h-8 w-8" />
      <span className="absolute bottom-1/2 translate-y-1/2 end-full me-3 bg-deep-black text-white text-sm px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {content.tooltip}
      </span>
    </a>
  );
};

export default WhatsAppButton;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export const WhatsAppButton: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Clinic WhatsApp Link
  const phone = '919876543210';
  const text = encodeURIComponent(
    'Hello Apex Dental Care Tirunelveli! I would like to inquire about a consultation appointment.'
  );
  const whatsappUrl = `https://wa.me/${phone}?text=${text}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip Label */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-navy-900/90 border border-emerald-500/40 text-emerald-300 text-xs font-medium shadow-xl backdrop-blur-md whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Chat with our clinic</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Chat with Apex Dental Care Tirunelveli on WhatsApp"
        className="relative group w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 flex items-center justify-center text-white shadow-[0_0_25px_rgba(16,185,129,0.5)] hover:shadow-[0_0_40px_rgba(16,185,129,0.8)] hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <div className="absolute inset-0 rounded-full bg-emerald-400/30 animate-ping" />
        <MessageCircle className="w-7 h-7 relative z-10 drop-shadow-md group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </div>
  );
};

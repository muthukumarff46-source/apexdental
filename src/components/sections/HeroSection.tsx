import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, Sparkles, Shield, ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start text-left z-10"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 backdrop-blur-md mb-6 shadow-[0_0_20px_rgba(0,240,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="font-mono text-[11px] sm:text-xs tracking-widest text-cyan-300 font-semibold uppercase">
              ADVANCED DENTAL CARE • TIRUNELVELI
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.05] mb-6">
            Your Smile, <br />
            <span className="bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,240,255,0.4)]">
              Elevated.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-xl font-light leading-relaxed mb-8">
            Modern dental care powered by advanced 3D technology, state-of-the-art diagnostics, and personalized treatment in Tirunelveli.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => onNavigate('appointment')}
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-600 text-slate-950 font-bold text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:shadow-[0_0_45px_rgba(0,240,255,0.8)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group"
            >
              <Calendar className="w-4 h-4 text-slate-950" />
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('technology')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-navy-900/80 border border-cyan-500/30 hover:border-cyan-400 text-cyan-300 font-semibold text-sm tracking-wide backdrop-blur-xl hover:bg-cyan-500/10 transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Explore Our Care</span>
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 w-full max-w-lg">
            <div>
              <span className="block font-heading font-extrabold text-xl sm:text-2xl text-white">15+ Yrs</span>
              <span className="block text-xs text-slate-400 font-light mt-0.5">Clinical Excellence</span>
            </div>
            <div>
              <span className="block font-heading font-extrabold text-xl sm:text-2xl text-cyan-400">3D Scan</span>
              <span className="block text-xs text-slate-400 font-light mt-0.5">Digital Imaging</span>
            </div>
            <div>
              <span className="block font-heading font-extrabold text-xl sm:text-2xl text-white">10k+</span>
              <span className="block text-xs text-slate-400 font-light mt-0.5">Happy Smiles</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column Floating 3D Badge Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end items-center pointer-events-none"
        >
          {/* Floating Label: Precision Care */}
          <div className="glass-panel px-4 py-2.5 rounded-2xl border border-cyan-400/40 shadow-[0_0_30px_rgba(0,240,255,0.25)] flex items-center gap-3 backdrop-blur-xl animate-float pointer-events-auto">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300">
              <Shield className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <span className="block font-heading font-bold text-xs text-white">Precision Care</span>
              <span className="block text-[10px] text-cyan-300 font-mono">Microscopic Dentistry</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Hint */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-auto cursor-pointer"
        onClick={() => onNavigate('story')}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-cyan-400/80 font-semibold">
          SCROLL TO EXPLORE
        </span>
        <ChevronDown className="w-4 h-4 text-cyan-400 animate-bounce" />
      </motion.div>
    </section>
  );
};

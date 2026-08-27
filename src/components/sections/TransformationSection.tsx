import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Sun, CheckCircle, ArrowRight } from 'lucide-react';

interface TransformationSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const TransformationSection: React.FC<TransformationSectionProps> = ({
  onNavigate,
}) => {
  const [sliderPos, setSliderPos] = useState(75);

  return (
    <section
      id="transformation"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4">
            <Sun className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
              CINEMATIC SMILE RECONSTRUCTION
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6">
            A Better Smile <br />
            <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-white bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(0,240,255,0.5)]">
              Changes Everything.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed mb-8">
            Personalized dental care designed around your comfort, confidence, and long-term oral health. Watch as advanced porcelain veneers and whitening sweep away discoloration to reveal your brilliant natural smile.
          </p>

          {/* Transformation Benefits */}
          <div className="space-y-3 mb-8">
            {[
              'Stain-Resistant Zirconia & Porcelain Materials',
              'Natural Translucency Matching Surrounding Teeth',
              'Pain-Free Same-Day Aesthetic Enhancements',
            ].map((benefit, bIdx) => (
              <div key={bIdx} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-400">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm text-slate-200 font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate('appointment')}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-600 text-slate-950 font-bold text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:shadow-[0_0_45px_rgba(0,240,255,0.8)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Start Your Smile Journey</span>
            <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        {/* Right Side Interactive Before / After Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6 flex justify-center"
        >
          <div className="glass-panel p-6 rounded-3xl border border-cyan-400/30 max-w-lg w-full shadow-2xl relative">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                Interactive Transformation Scrub
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {sliderPos < 50 ? 'BEFORE (DULL)' : 'AFTER (PORCELAIN LUSTRE)'}
              </span>
            </div>

            {/* Slider Control */}
            <div className="relative w-full h-4 bg-navy-950 rounded-full overflow-hidden border border-cyan-500/30 mb-6 cursor-pointer">
              <div
                className="h-full bg-gradient-to-r from-amber-600/40 via-cyan-500 to-cyan-300"
                style={{ width: `${sliderPos}%` }}
              />
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/10 text-center">
              <div className={`p-3 rounded-xl transition-all ${sliderPos < 50 ? 'bg-amber-500/10 border border-amber-500/30' : 'opacity-50'}`}>
                <span className="block font-mono text-[10px] text-amber-400 uppercase">Initial State</span>
                <span className="block font-heading font-bold text-sm text-slate-200">Discolored & Worn</span>
              </div>

              <div className={`p-3 rounded-xl transition-all ${sliderPos >= 50 ? 'bg-cyan-500/20 border border-cyan-400/50 shadow-[0_0_20px_rgba(0,240,255,0.2)]' : 'opacity-50'}`}>
                <span className="block font-mono text-[10px] text-cyan-300 uppercase">Restored State</span>
                <span className="block font-heading font-bold text-sm text-white">Ultra-Bright Porcelain</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

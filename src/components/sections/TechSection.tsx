import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Activity, Zap, Layers, Sparkles } from 'lucide-react';

export const TechSection: React.FC = () => {
  const techCards = [
    {
      icon: Cpu,
      title: 'Digital Diagnosis',
      desc: 'AI-assisted cavity and periodontal bone loss detection with 99.8% diagnostic accuracy.',
      tag: 'AI DIAGNOSTICS',
    },
    {
      icon: Activity,
      title: 'Modern Imaging',
      desc: 'CBCT 3D volumetric scanning capturing bone density and nerve placement in high resolution.',
      tag: 'CBCT 3D HD',
    },
    {
      icon: Zap,
      title: 'Precision Treatment',
      desc: 'Computerized laser dentistry allowing virtually painless, minimally invasive procedures.',
      tag: 'LASER TECH',
    },
    {
      icon: Layers,
      title: 'Personalized Care',
      desc: 'Custom CAD/CAM zirconia crown milling tailored specifically to your unique bite aesthetics.',
      tag: 'CAD/CAM MILLING',
    },
  ];

  return (
    <section
      id="technology"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
              ADVANCED 3D DENTAL INNOVATION
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6"
          >
            Technology Behind <br />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(0,240,255,0.4)]">
              Better Care.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 font-light"
          >
            By integrating 3D volumetric scanners, intraoral digital cameras, and CAD/CAM robotic milling in our Tirunelveli clinic, we deliver dental care that is faster, safer, and remarkably comfortable.
          </motion.p>
        </div>

        {/* Small Tech Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="glass-panel glass-panel-hover p-6 rounded-3xl border border-cyan-500/20 relative overflow-hidden group"
              >
                {/* Subtle top glow bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <span className="font-mono text-[9px] font-semibold text-cyan-400/80 uppercase tracking-widest bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-500/20">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-cyan-200 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

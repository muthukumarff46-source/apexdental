import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Eye, Cpu, CheckCircle2 } from 'lucide-react';

export const ScrollStorySection: React.FC = () => {
  const storyFeatures = [
    {
      icon: Eye,
      title: 'Digital Imaging',
      desc: 'Ultra-low radiation high-resolution digital radiographs.',
    },
    {
      icon: Scan,
      title: '3D Scanning',
      desc: 'Intraoral optical scanner capturing 100,000 data points per second.',
    },
    {
      icon: Cpu,
      title: 'Precision Planning',
      desc: 'Computer-guided smile simulation & keyhole surgical guides.',
    },
  ];

  return (
    <section
      id="story"
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Story Text Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-300 font-semibold">
              SECTION 02 • DIAGNOSTIC STORYTELLING
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6">
            “Precision Begins With{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Understanding.”
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed mb-8">
            Advanced diagnostics help our dental team in Tirunelveli examine your dental anatomy down to the micron. We eliminate guesswork to plan every treatment with surgical precision and complete transparency.
          </p>

          <div className="space-y-4">
            {storyFeatures.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: idx * 0.15, duration: 0.6 }}
                  className="glass-panel p-4 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 transition-all flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-white text-sm sm:text-base flex items-center gap-2">
                      {item.title}
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-light mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right side floating labels overlay */}
        <div className="lg:col-span-6 relative h-96 flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full flex flex-col gap-6 items-end"
          >
            <div className="glass-panel px-4 py-2.5 rounded-2xl border border-cyan-400/40 shadow-lg text-right animate-float pointer-events-auto">
              <span className="block font-mono text-[10px] text-cyan-400 font-semibold">01 / DIAGNOSTICS</span>
              <span className="block font-heading font-bold text-sm text-white">Digital Imaging</span>
            </div>

            <div
              className="glass-panel px-4 py-2.5 rounded-2xl border border-cyan-400/40 shadow-lg text-right animate-float pointer-events-auto"
              style={{ animationDelay: '1s' }}
            >
              <span className="block font-mono text-[10px] text-cyan-400 font-semibold">02 / MICRON SCAN</span>
              <span className="block font-heading font-bold text-sm text-white">3D Scanning</span>
            </div>

            <div
              className="glass-panel px-4 py-2.5 rounded-2xl border border-cyan-400/40 shadow-lg text-right animate-float pointer-events-auto"
              style={{ animationDelay: '2s' }}
            >
              <span className="block font-mono text-[10px] text-cyan-400 font-semibold">03 / VIRTUAL SIMULATION</span>
              <span className="block font-heading font-bold text-sm text-white">Precision Planning</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

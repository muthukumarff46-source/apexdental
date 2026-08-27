import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Heart, Sparkles, Check } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const trustPillars = [
    {
      icon: Award,
      title: 'Experienced Dental Team',
      desc: 'Super-specialist MDS surgeons trained at premier dental institutes with over 15+ years of combined clinical mastery.',
    },
    {
      icon: Sparkles,
      title: 'Modern Equipment',
      desc: 'German-engineered intraoral scanners, digital 3D CBCT imaging, and pain-free water laser dental systems.',
    },
    {
      icon: Heart,
      title: 'Personalized Care',
      desc: 'Customized treatment roadmaps aligned with your schedule, budget, and exact aesthetic expectations.',
    },
    {
      icon: ShieldCheck,
      title: 'Patient-First Approach',
      desc: 'Hospital-grade autoclaved sterilization, zero-wait appointments, and compassionate, transparent consultation.',
    },
  ];

  return (
    <section
      id="trust"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full z-10">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
              UNCOMPROMISED CLINICAL INTEGRITY
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.1 }}
            className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6"
          >
            Built On Trust & <br />
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Patient Satisfaction.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 font-light"
          >
            We take pride in setting the standard for ethical, transparent, and technology-driven dentistry in Tirunelveli.
          </motion.p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {trustPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="glass-panel p-8 rounded-3xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all flex items-start gap-6 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                  <Icon className="w-7 h-7 text-cyan-400" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-white mb-2 group-hover:text-cyan-200 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Hygiene & Safety Standards Banner */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-cyan-400/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-white text-base sm:text-lg">
                100% Class-B Autoclave Sterilization Protocol
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 font-light">
                All instruments undergo multi-stage ultrasonic cleaning and sealed pouch autoclave sterilization.
              </p>
            </div>
          </div>

          <div className="font-mono text-xs text-cyan-300 bg-cyan-950/80 px-4 py-2 rounded-xl border border-cyan-500/30 shrink-0">
            NABH CERTIFIED STANDARDS
          </div>
        </div>
      </div>
    </section>
  );
};

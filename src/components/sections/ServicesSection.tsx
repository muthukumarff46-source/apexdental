import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Stethoscope,
  Smile,
  ShieldCheck,
  Zap,
  Activity,
  Heart,
  ArrowRight,
} from 'lucide-react';
import type { ServiceItem } from '../../types';

interface ServicesSectionProps {
  onHoverService: (id: string | null) => void;
  onNavigate: (sectionId: string) => void;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'general',
    title: 'General Dentistry',
    subtitle: 'Comprehensive Care',
    description: 'Routine checkups, scaling, cavity restoration, and preventative oral health treatments for the whole family.',
    iconName: 'Stethoscope',
    badge: 'PREVENTATIVE',
    features: ['Digital X-rays', 'Ultrasonic Scaling', 'Fluoride Shield'],
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    subtitle: 'Smile Makeovers',
    description: 'Porcelain veneers, teeth whitening, gum contouring, and aesthetic smile transformations designed to wao.',
    iconName: 'Smile',
    badge: 'POPULAR',
    features: ['Laser Whitening', 'Ultra-thin Veneers', 'Digital Smile Design'],
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    subtitle: 'Permanent Replacement',
    description: 'Biocompatible titanium implants with natural porcelain crowns for lifelong tooth replacement.',
    iconName: 'ShieldCheck',
    badge: 'ADVANCED',
    features: ['Guided Surgery', 'Same-day Teeth', '3D Bone Mapping'],
  },
  {
    id: 'ortho',
    title: 'Orthodontics',
    subtitle: 'Align & Straighten',
    description: 'Invisible clear aligners and modern ceramic braces to straighten teeth discreetly and comfortably.',
    iconName: 'Zap',
    badge: 'CLEAR ALIGNERS',
    features: ['Invisible Trays', 'Fast Alignment', '3D Simulation'],
  },
  {
    id: 'rootcanal',
    title: 'Root Canal Treatment',
    subtitle: 'Painless Single-Visit',
    description: 'Microscopic single-sitting root canal procedures designed to save your natural tooth with zero pain.',
    iconName: 'Activity',
    badge: 'PAIN-FREE',
    features: ['Rotary Endodontics', 'Rubber Dam Isolation', 'Apex Locator'],
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    subtitle: 'Gentle Kids Care',
    description: 'Friendly, fear-free dental care for children, focusing on healthy habits and early bite development.',
    iconName: 'Heart',
    badge: 'KIDS SPECIALIST',
    features: ['Friendly Environment', 'Sealants & Fluoride', 'Habit Correction'],
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onHoverService,
  onNavigate,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope':
        return Stethoscope;
      case 'Smile':
        return Smile;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Zap':
        return Zap;
      case 'Activity':
        return Activity;
      default:
        return Heart;
    }
  };

  return (
    <section
      id="treatments"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
                OUR SPECIALIZED DENTAL PROCEDURES
              </span>
            </div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              World-Class <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                Treatments.
              </span>
            </h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base max-w-md font-light">
            Hover over any procedure card to explore 3D clinical insights and personalized care options available at Apex Dental Tirunelveli.
          </p>
        </div>

        {/* 3D Floating Interactive Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {servicesData.map((service, idx) => {
            const Icon = getIcon(service.iconName);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                onMouseEnter={() => onHoverService(service.id)}
                onMouseLeave={() => onHoverService(null)}
                className="glass-panel glass-panel-hover p-7 rounded-3xl border border-cyan-500/20 relative group flex flex-col justify-between"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-6 h-6 text-cyan-400" />
                    </div>
                    <span className="font-mono text-[9px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-400/30">
                      {service.badge}
                    </span>
                  </div>

                  <span className="block font-mono text-[10px] uppercase text-cyan-400 tracking-wider mb-1">
                    {service.subtitle}
                  </span>
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-3 group-hover:text-cyan-200 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feat, fIdx) => (
                      <span
                        key={fIdx}
                        className="text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action */}
                <button
                  onClick={() => onNavigate('appointment')}
                  className="w-full py-3 rounded-xl bg-navy-900/80 border border-cyan-500/30 group-hover:border-cyan-400 text-cyan-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 group-hover:bg-cyan-500/20 transition-all duration-300"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

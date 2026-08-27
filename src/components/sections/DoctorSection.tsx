import React from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin, Clock, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

interface DoctorSectionProps {
  onNavigate: (sectionId: string) => void;
}

export const DoctorSection: React.FC<DoctorSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="doctor"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Clinic Showcase Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6 relative"
        >
          <div className="glass-panel p-3 rounded-3xl border border-cyan-500/30 overflow-hidden shadow-2xl relative group">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80"
              alt="Apex Dental Clinic State-of-the-Art Suite in Tirunelveli"
              className="w-full h-80 sm:h-96 object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent p-6 flex flex-col justify-end">
              <span className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest mb-1">
                TIRUNELVELI CLINIC SUITE
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-white">
                Apex Dental Care & Implant Center
              </h3>
              <p className="text-xs text-slate-300 font-light mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>42 High Ground Road, Palayamkottai, Tirunelveli - 627002</span>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Side Story & Team Highlights */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
              COMPASSIONATE PATIENT EXPERIENCE
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight mb-6">
            Care That Feels{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Personal.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed mb-6">
            From your initial 3D digital consultation to post-treatment follow-up, every step is designed to make your dental experience comfortable, clear, and completely stress-free.
          </p>

          {/* Key Comfort Highlights */}
          <div className="space-y-3 mb-8">
            {[
              'Sedation & Pain-Free Dental Options Available',
              'Transparent Treatment Costs with No Hidden Fees',
              'Convenient Weekend & Evening Consultation Hours',
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                <span className="text-sm text-slate-200">{item}</span>
              </div>
            ))}
          </div>

          {/* Hours & Action */}
          <div className="glass-panel p-4 rounded-2xl border border-cyan-500/20 mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-cyan-400" />
              <div>
                <span className="block font-heading font-bold text-xs text-white">Clinic Timings</span>
                <span className="block text-xs text-slate-300 font-mono">Mon - Sat: 9:00 AM - 8:00 PM</span>
              </div>
            </div>
            <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/30">
              OPEN TODAY
            </span>
          </div>

          <button
            onClick={() => onNavigate('appointment')}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-600 text-slate-950 font-bold text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_45px_rgba(0,240,255,0.7)] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 group"
          >
            <Calendar className="w-4 h-4 text-slate-950" />
            <span>Meet Our Team</span>
            <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

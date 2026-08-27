import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Calendar, Phone, MessageCircle, Sparkles, CheckCircle2, User, Send } from 'lucide-react';
import type { AppointmentFormData } from '../../types';

export const AppointmentSection: React.FC = () => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    fullName: '',
    phone: '',
    email: '',
    treatment: 'General Dentistry',
    preferredDate: '',
    preferredTime: '10:00 AM',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const treatments = [
    'General Dentistry & Checkup',
    'Cosmetic Dentistry & Veneers',
    'Dental Implants',
    'Clear Aligners & Orthodontics',
    'Root Canal Treatment',
    'Pediatric Dental Care',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    setIsSubmitting(true);

    // Simulate submission delay / Formspree hook
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger celebratory confetti burst!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f0ff', '#38bdf8', '#ffffff', '#10b981'],
      });
    }, 1200);
  };

  const phone = '919876543210';
  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent('Hi Apex Dental Tirunelveli! I would like to book an appointment.')}`;

  return (
    <section
      id="appointment"
      className="relative min-h-screen w-full flex flex-col justify-center py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side Copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300 font-semibold">
              ELEVATE YOUR ORAL HEALTH TODAY
            </span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight mb-6">
            Ready for Your <br />
            <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-white bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,240,255,0.5)]">
              Best Smile?
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed mb-8">
            Book a personalized 3D consultation with our dental care team in Tirunelveli. Experience minimal wait times, transparent guidance, and exceptional care.
          </p>

          <div className="space-y-4 mb-8">
            <a
              href="tel:+919876543210"
              className="glass-panel p-4 rounded-2xl border border-cyan-500/20 hover:border-cyan-400/50 flex items-center gap-4 transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <span className="block font-mono text-[10px] text-cyan-400 uppercase">DIRECT CLINIC LINE</span>
                <span className="block font-heading font-bold text-white text-base">+91 98765 43210</span>
              </div>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-4 rounded-2xl border border-emerald-500/30 hover:border-emerald-400 flex items-center gap-4 transition-all group bg-emerald-950/20"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <span className="block font-mono text-[10px] text-emerald-400 uppercase">INSTANT WHATSAPP BOOKING</span>
                <span className="block font-heading font-bold text-white text-base">Chat on WhatsApp</span>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Right Side Form Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-7"
        >
          <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-cyan-400/30 shadow-[0_0_50px_rgba(0,240,255,0.15)] relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="border-b border-white/10 pb-4 mb-6">
                    <h3 className="font-heading font-bold text-2xl text-white">
                      Request Consultation
                    </h3>
                    <p className="text-xs text-slate-400 font-light mt-1">
                      Fill out your details below and our clinic reception will confirm your slot.
                    </p>
                  </div>

                  {/* Full Name & Phone Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-cyan-300 uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ananth Krishnan"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-950/80 border border-cyan-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-cyan-300 uppercase tracking-wider mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-950/80 border border-cyan-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Treatment & Date Selector */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono text-cyan-300 uppercase tracking-wider mb-2">
                        Select Treatment
                      </label>
                      <select
                        value={formData.treatment}
                        onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-navy-950/80 border border-cyan-500/30 text-white text-sm focus:outline-none focus:border-cyan-400 transition-all"
                      >
                        {treatments.map((t, idx) => (
                          <option key={idx} value={t} className="bg-navy-950 text-white">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-cyan-300 uppercase tracking-wider mb-2">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-950/80 border border-cyan-500/30 text-white text-sm focus:outline-none focus:border-cyan-400 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-cyan-400 to-blue-600 text-slate-950 font-bold text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:shadow-[0_0_45px_rgba(0,240,255,0.8)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
                        Processing Request...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-slate-950" />
                        <span>Request Appointment</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                /* Success State Animation */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 rounded-full bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 mx-auto mb-6 shadow-[0_0_40px_rgba(0,240,255,0.4)]">
                    <CheckCircle2 className="w-10 h-10 text-cyan-400" />
                  </div>

                  <h3 className="font-heading font-extrabold text-3xl text-white mb-2">
                    Appointment Requested!
                  </h3>

                  <p className="text-sm text-slate-300 font-light max-w-md mx-auto mb-6">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. Our reception team at Apex Dental Care Tirunelveli will call you at{' '}
                    <span className="text-cyan-300 font-mono">{formData.phone}</span> shortly to confirm your consultation time.
                  </p>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        email: '',
                        treatment: 'General Dentistry',
                        preferredDate: '',
                        preferredTime: '10:00 AM',
                        notes: '',
                      });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-navy-900 border border-cyan-500/30 text-cyan-400 text-xs font-mono uppercase tracking-wider hover:bg-cyan-500/10 transition-colors"
                  >
                    Submit Another Request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Minimal Footer */}
      <footer className="mt-24 pt-8 border-t border-white/10 text-center text-xs text-slate-400 font-light flex flex-col sm:flex-row items-center justify-between gap-4 max-w-7xl mx-auto w-full z-10">
        <div>
          © {new Date().getFullYear()} Apex Dental Care Tirunelveli. All rights reserved.
        </div>
        <div className="flex items-center gap-6 font-mono text-[11px] text-cyan-400/80">
          <span>HIGH GROUND ROAD, PALAYAMKOTTAI</span>
          <span>•</span>
          <span>TIRUNELVELI, TAMIL NADU</span>
        </div>
      </footer>
    </section>
  );
};

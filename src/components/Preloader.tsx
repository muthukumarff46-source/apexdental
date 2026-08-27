import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  isLoading: boolean;
}

export const Preloader: React.FC<PreloaderProps> = ({ isLoading }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {(isLoading || progress < 100) && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950 text-white"
        >
          {/* Animated Glowing Tooth Icon */}
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full animate-pulse"></div>
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                rotateY: [0, 180, 360],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-20 h-20 flex items-center justify-center rounded-2xl border border-cyan-500/30 bg-navy-900/80 backdrop-blur-xl shadow-[0_0_40px_rgba(0,240,255,0.3)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00f0ff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-10 h-10 drop-shadow-[0_0_10px_rgba(0,240,255,0.8)]"
              >
                <path d="M12 2C8.5 2 6 4.5 6 8c0 2.5 1 5.5 2.5 8.5C9.8 19 11 21.5 11 22h2c0-.5 1.2-3 2.5-5.5C17 13.5 18 10.5 18 8c0-3.5-2.5-6-6-6zm0 14c-1.5 0-3-1.5-3-3s1.5-3 3-3 3 1.5 3 3-1.5 3-3 3z" />
              </svg>
            </motion.div>
          </div>

          {/* Loading Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl md:text-2xl font-heading font-semibold tracking-wider text-slate-100 mb-3 text-center px-4"
          >
            Preparing your smile experience...
          </motion.h2>

          <p className="text-xs uppercase tracking-[0.25em] text-cyan-400 font-mono mb-8">
            APEX DENTAL CARE • TIRUNELVELI
          </p>

          {/* Progress Bar Container */}
          <div className="w-64 md:w-80 h-1.5 bg-navy-900 rounded-full overflow-hidden border border-cyan-500/20 shadow-inner relative">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.8)]"
              style={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          <div className="mt-3 font-mono text-xs text-slate-400">
            {Math.min(progress, 100)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

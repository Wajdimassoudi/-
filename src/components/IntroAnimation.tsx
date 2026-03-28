import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroAnimationProps {
  onComplete: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 1000),
      setTimeout(() => setStep(2), 2500),
      setTimeout(() => setStep(3), 4000),
      setTimeout(() => onComplete(), 5500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50 overflow-hidden">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-widest uppercase">
              Al-Muhtaref
            </h1>
            <p className="text-orange-500 mt-2 text-xl font-light">The Professional</p>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white font-serif italic">
              المحترف
            </h1>
            <p className="text-orange-500 mt-2 text-xl font-light">منصة الذكاء الاصطناعي الشاملة</p>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-3 gap-4 max-w-md"
          >
            {[...Array(9)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="h-16 bg-orange-500/20 border border-orange-500/40 rounded-lg flex items-center justify-center"
              >
                <div className="w-8 h-1 bg-orange-500 rounded-full animate-pulse" />
              </motion.div>
            ))}
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-white text-2xl font-mono"
          >
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 0.5 }}
            >
              _
            </motion.span>
            INITIALIZING SYSTEM...
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(242,125,38,0.1),transparent_70%)]" />
        <div className="absolute w-full h-px bg-orange-500/20 top-1/4" />
        <div className="absolute w-full h-px bg-orange-500/20 top-2/4" />
        <div className="absolute w-full h-px bg-orange-500/20 top-3/4" />
        <div className="absolute h-full w-px bg-orange-500/20 left-1/4" />
        <div className="absolute h-full w-px bg-orange-500/20 left-2/4" />
        <div className="absolute h-full w-px bg-orange-500/20 left-3/4" />
      </div>
    </div>
  );
};

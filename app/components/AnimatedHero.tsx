"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function AnimatedHero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.9]);

  return (
    <motion.section 
      style={{ y, opacity, scale }}
      className="relative min-h-screen flex flex-col justify-center items-center px-4 pt-20 z-10"
    >
      <div className="text-center space-y-6 max-w-4xl mx-auto">
        <motion.h4 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-teloz-gold font-bold uppercase tracking-[0.3em] text-sm sm:text-base"
        >
          The Ultimate Goal of Digital Evolution.
        </motion.h4>
        
        <motion.h1 
          initial={{ opacity: 0, filter: "blur(10px)", scale: 0.9 }}
          animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-playfair text-7xl sm:text-8xl md:text-9xl font-bold italic text-white drop-shadow-2xl mb-8"
        >
          Το τέλος
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="pt-12"
        >
          <a href="#about" className="relative inline-flex group">
            <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-teloz-gold via-white to-teloz-gold rounded-full blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt"></div>
            <button className="relative inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-white transition-all duration-200 bg-teloz-bg border border-white/10 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 uppercase tracking-widest">
              Explore Architecture
            </button>
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}

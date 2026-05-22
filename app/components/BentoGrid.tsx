"use client";

import { motion } from "framer-motion";
import { Cpu, Zap, Code2, Boxes } from "lucide-react";

export function BentoGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 },
    },
  };

  return (
    <section id="about" className="py-32 px-6 lg:px-20 max-w-7xl mx-auto">
      <div className="mb-16 text-center">
        <h2 className="font-cinzel text-sm text-teloz-gold tracking-widest font-bold uppercase mb-4">
          Architected on Cartwright
        </h2>
        <h3 className="text-4xl md:text-5xl font-bold text-white font-playfair italic">
          B2B Excellence, Reimagined.
        </h3>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Large Feature */}
        <motion.div variants={itemVariants} className="md:col-span-2 p-8 md:p-12 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <Cpu size={120} />
          </div>
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-full bg-teloz-gold/20 flex items-center justify-center text-teloz-gold mb-6">
                <Cpu size={24} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">AI-First Development</h4>
              <p className="text-white/60 max-w-md leading-relaxed text-lg">
                Teloz leverages the Cartwright architecture to weave Artificial Intelligence into the very fabric of the site. From intelligent lead scoring to generative UI components.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Small Feature 1 */}
        <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md relative overflow-hidden group hover:bg-white/[0.04] transition-colors">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white mb-6">
            <Zap size={24} />
          </div>
          <h4 className="text-xl font-bold text-white mb-4">100/100 Performance</h4>
          <p className="text-white/60 leading-relaxed text-sm">
            Powered by Next.js 15 and deployed on Edge networks. Your B2B showcase loads instantly anywhere in the world, ensuring zero drop-off rates.
          </p>
        </motion.div>

        {/* Small Feature 2 */}
        <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md relative overflow-hidden group hover:bg-white/[0.04] transition-colors">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white mb-6">
            <Code2 size={24} />
          </div>
          <h4 className="text-xl font-bold text-white mb-4">No Webshop? No Problem.</h4>
          <p className="text-white/60 leading-relaxed text-sm">
            We stripped away the e-commerce overhead to create a lean, mean, lead-generating machine. Perfect for agencies and service businesses.
          </p>
        </motion.div>

        {/* Medium Feature */}
        <motion.div variants={itemVariants} className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-br from-teloz-gold/10 to-transparent border border-teloz-gold/20 backdrop-blur-md relative overflow-hidden group">
          <div className="flex flex-col md:flex-row gap-8 items-center h-full">
            <div className="flex-1">
              <h4 className="text-2xl font-bold text-white mb-4">Liquid Canvas Engine</h4>
              <p className="text-white/60 leading-relaxed">
                Our bespoke WebGL engine powers fluid, interactive backgrounds that respond to user presence. It's not just a website; it's a living digital entity.
              </p>
            </div>
            <div className="w-24 h-24 rounded-full bg-teloz-gold/20 flex items-center justify-center animate-pulse">
              <Boxes size={40} className="text-teloz-gold" />
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}

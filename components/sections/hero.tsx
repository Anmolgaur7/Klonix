'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onGetStarted?: () => void;
}

export default function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 md:pt-20 overflow-hidden">
      {/* Animated background gradient */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
          animation: 'gradient-shift 8s ease infinite'
        }}
      />

      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 198, 255, 0.1) 25%, rgba(0, 198, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 198, 255, 0.1) 75%, rgba(0, 198, 255, 0.1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 198, 255, 0.1) 25%, rgba(0, 198, 255, 0.1) 26%, transparent 27%, transparent 74%, rgba(0, 198, 255, 0.1) 75%, rgba(0, 198, 255, 0.1) 76%, transparent 77%, transparent)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Floating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/30"
        >
          <span className="text-primary text-sm font-semibold">Welcome to the Future</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="block mb-2">Build · Scale · Evolve</span>
          <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            Your Vision, Our Expertise
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-base md:text-lg text-foreground/70 mb-10 max-w-2xl mx-auto leading-relaxed px-4 md:px-0"
        >
          Cutting-edge software development for Web, Mobile, Blockchain, and AI. We transform ideas into powerful digital solutions that scale.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            onClick={onGetStarted}
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 198, 255, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-background font-semibold transition transform"
          >
            Get Started
            <ArrowRight className="inline ml-2" size={20} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: 'var(--primary)', backgroundColor: 'rgba(0, 198, 255, 0.1)' }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 border border-primary/50 rounded-lg text-foreground font-semibold transition"
          >
            View Our Work
          </motion.button>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-32 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
          className="absolute bottom-32 right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl"
        />
      </div>


    </section>
  );
}

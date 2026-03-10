'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

interface StatItem {
  label: string;
  value: number;
  suffix: string;
}

const stats: StatItem[] = [
  { label: 'Projects Delivered', value: 50, suffix: '+' },
  { label: 'Countries Served', value: 2, suffix: '' },
  { label: 'Service Domains', value: 4, suffix: '' },
];

const StatCounter = ({ stat, isInView }: { stat: StatItem; isInView: boolean }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      setDisplayValue(Math.floor(stat.value * progress));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(stat.value);
      }
    };

    animate();
  }, [isInView, stat.value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
        {displayValue}{stat.suffix}
      </div>
      <div className="text-foreground/70 text-lg">{stat.label}</div>
    </motion.div>
  );
};

export default function WhyKlonix() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-24 px-6 bg-gradient-to-b from-background via-card/20 to-background overflow-hidden">
      {/* Animated background decoration */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 50% 0%, rgba(0, 198, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 0% 100%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 50%, rgba(0, 198, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 100% 100%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 100%, rgba(0, 198, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 100% 0%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute inset-0 opacity-30 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-block mb-4 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30"
          >
            <span className="text-secondary text-sm font-semibold">Why Klonix</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Choose Us</span>
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-foreground/60 max-w-2xl mx-auto text-lg"
          >
            Proven expertise, exceptional results, and a commitment to your success
          </motion.p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {stats.map((stat, index) => (
            <StatCounter key={index} stat={stat} isInView={isInView} />
          ))}
        </div>

        {/* Why choose section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            {
              title: 'Expert Team',
              description: 'Industry veterans with decades of combined experience in cutting-edge technologies.',
              icon: '🚀'
            },
            {
              title: 'Quality Focus',
              description: 'We prioritize code quality, security, and performance in every project we deliver.',
              icon: '⚡'
            },
            {
              title: 'Client Success',
              description: 'Your growth is our growth. We\'re invested in the long-term success of your business.',
              icon: '🎯'
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -15, scale: 1.05 }}
              className="group relative p-8 rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition overflow-hidden"
            >
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl"
              />
              <motion.div 
                className="absolute top-4 right-4 text-4xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {item.icon}
              </motion.div>
              <h3 className="relative text-xl font-bold mb-3 text-primary group-hover:text-secondary transition">{item.title}</h3>
              <p className="relative text-foreground/70 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Code2, Smartphone, Cpu, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    description: 'Modern, scalable web applications built with cutting-edge technologies and best practices.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile solutions for iOS and Android that users love.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Cpu,
    title: 'Blockchain',
    description: 'Smart contracts and decentralized applications built on secure, proven networks.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Sparkles,
    title: 'AI Solutions',
    description: 'Intelligent systems powered by machine learning and advanced AI models.',
    gradient: 'from-green-500 to-emerald-500',
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl opacity-0 group-hover:opacity-100 transition blur-xl" />
      
      <div className="relative h-full p-8 rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition overflow-hidden group-hover:shadow-2xl group-hover:shadow-primary/20">
        {/* Background gradient animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10"
        />

        {/* Animated border effect */}
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 rounded-xl"
            style={{
              background: 'conic-gradient(from 0deg, rgba(0, 198, 255, 0.5), rgba(123, 47, 247, 0.5), rgba(0, 198, 255, 0.5))',
              padding: '1px',
            }}
          >
            <div className="absolute inset-1 rounded-xl bg-card/50 backdrop-blur-sm" />
          </motion.div>
        )}

        {/* Icon */}
        <motion.div
          animate={{ scale: isHovered ? 1.2 : 1, y: isHovered ? -15 : 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 mb-6 p-4 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/10 inline-block group-hover:shadow-lg group-hover:shadow-primary/30"
        >
          <Icon size={32} className="text-primary" />
        </motion.div>

        {/* Title */}
        <motion.h3
          animate={{ color: isHovered ? 'var(--primary)' : 'var(--foreground)' }}
          className="relative z-10 text-2xl font-bold mb-3 transition"
        >
          {service.title}
        </motion.h3>

        {/* Description */}
        <p className="relative z-10 text-foreground/70 leading-relaxed">
          {service.description}
        </p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 mt-6 h-1 w-12 bg-gradient-to-r from-primary to-secondary origin-left"
        />
      </div>
    </motion.div>
  );
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 px-6 bg-background overflow-hidden">
      {/* Animated background decoration */}
      <motion.div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      
      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"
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
            className="inline-block mb-4 px-4 py-2 rounded-full bg-primary/10 border border-primary/30"
          >
            <span className="text-primary text-sm font-semibold">Our Services</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Cutting-Edge <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Solutions</span>
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-foreground/60 max-w-2xl mx-auto text-lg"
          >
            Comprehensive solutions across Web, Mobile, Blockchain, and AI technologies
          </motion.p>
        </motion.div>

        {/* Service cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

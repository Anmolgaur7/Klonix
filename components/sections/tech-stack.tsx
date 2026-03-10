'use client';

import { motion } from 'framer-motion';

const techs = [
  'React', 'Next.js', 'Node.js', 'Python', 'TensorFlow',
  'Flutter', 'Solidity', 'AWS', 'PostgreSQL', 'MongoDB',
  'Docker', 'Kubernetes', 'GraphQL', 'TypeScript', 'Web3.js'
];

export default function TechStack() {
  return (
    <section id="tech" className="relative py-24 px-6 bg-gradient-to-b from-background to-card/20 overflow-hidden">
      {/* Animated background decoration */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 25% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 75% 50%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 25% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 opacity-20 pointer-events-none"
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
            <span className="text-primary text-sm font-semibold">Our Tech Arsenal</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built With <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Modern Tech</span>
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-foreground/60 max-w-2xl mx-auto text-lg"
          >
            Cutting-edge technologies for maximum performance and scalability
          </motion.p>
        </motion.div>

        {/* Marquee container */}
        <div className="relative overflow-hidden">
          {/* Gradient fade left */}
          <div className="absolute left-0 top-0 z-10 w-32 h-full bg-gradient-to-r from-background to-transparent pointer-events-none" />
          
          {/* Gradient fade right */}
          <div className="absolute right-0 top-0 z-10 w-32 h-full bg-gradient-to-l from-background to-transparent pointer-events-none" />

          {/* Marquee content */}
          <motion.div
            animate={{ x: [-100, -1920] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="flex gap-8 py-8"
          >
            {/* First set */}
            {techs.map((tech, index) => (
              <motion.div
                key={`first-${index}`}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-6 py-3 rounded-lg border border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/10 transition min-w-max"
              >
                <span className="font-semibold text-foreground">{tech}</span>
              </motion.div>
            ))}

            {/* Second set (duplicate for seamless loop) */}
            {techs.map((tech, index) => (
              <motion.div
                key={`second-${index}`}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-6 py-3 rounded-lg border border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-primary/10 transition min-w-max"
              >
                <span className="font-semibold text-foreground">{tech}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats below marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          {[
            { label: 'Technologies', value: '15+' },
            { label: 'Frameworks', value: '20+' },
            { label: 'Tools', value: '30+' }
          ].map((item, index) => (
            <div key={index} className="text-center p-6 rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                {item.value}
              </div>
              <div className="text-foreground/60">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

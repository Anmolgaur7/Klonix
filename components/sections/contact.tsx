'use client';

import { motion } from 'framer-motion';
import { Mail, Send, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-6 bg-gradient-to-b from-background to-card/20 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(123, 47, 247, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.15) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="w-full h-full"
        />
      </div>

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity, delay: 1 }}
        className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Let's <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">Build Together</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Ready to transform your ideas into reality? Get in touch with our team and let's create something extraordinary.
          </p>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-2xl opacity-50" />

          {/* Form container */}
          <div className="relative p-10 rounded-2xl border border-border/30 bg-card/50 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary/50" size={20} />
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-lg bg-background/50 border border-primary/30 text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-background font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-primary/50 transition"
              >
                {isSubmitted ? 'Sent!' : 'Send Message'}
                <Send size={20} />
              </motion.button>
            </form>

            {/* Success message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: isSubmitted ? 1 : 0, y: isSubmitted ? 0 : 10 }}
              transition={{ duration: 0.3 }}
              className="mt-4 text-center text-primary font-semibold"
            >
              {isSubmitted && 'Thank you! We\'ll be in touch soon.'}
            </motion.div>
          </div>
        </motion.div>

        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Email Card */}
          <a
            href="mailto:anmolgaur26@gmail.com"
            className="group flex flex-col items-center text-center p-8 rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
              <Mail className="text-primary" size={24} />
            </div>
            <div className="text-foreground/60 text-sm mb-2">Email Us</div>
            <div className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:opacity-80 transition break-all p-2 w-full text-center">
              anmolgaur26@gmail.com
            </div>
            <p className="text-foreground/60 text-sm mt-4">We usually respond within 24 hours</p>
          </a>

          {/* Phone Card */}
          <a
            href="tel:+916230028359"
            className="group flex flex-col items-center text-center p-8 rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-secondary/20 transition-all duration-300">
              <Phone className="text-secondary" size={24} />
            </div>
            <div className="text-foreground/60 text-sm mb-2">Call Us</div>
            <div className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:opacity-80 transition break-all p-2 w-full text-center">
              +91 6230028359
            </div>
            <p className="text-foreground/60 text-sm mt-4">Available Mon-Fri, 9am to 6pm</p>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

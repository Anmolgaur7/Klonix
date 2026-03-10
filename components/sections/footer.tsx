'use client';

import { motion } from 'framer-motion';
import { Github } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border/30 bg-background/50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main footer content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link href="/" className="inline-block mb-4">
              <Image src="/logo.png" alt="Logo" width={180} height={180} className="w-44 h-auto object-contain" />
            </Link>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Transforming ideas into powerful digital solutions through cutting-edge technology and innovation.
            </p>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li><a href="#" className="hover:text-primary transition">Web Development</a></li>
              <li><a href="#" className="hover:text-primary transition">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-primary transition">Blockchain</a></li>
              <li><a href="#" className="hover:text-primary transition">AI Solutions</a></li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-foreground mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-foreground/60">
              <li><a href="#" className="hover:text-primary transition">About</a></li>
              <li><a href="#" className="hover:text-primary transition">Projects</a></li>
              <li><a href="#" className="hover:text-primary transition">Blog</a></li>
              <li><a href="#" className="hover:text-primary transition">Careers</a></li>
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 className="font-bold text-foreground mb-4">Follow Us</h4>
            <motion.a
              href="https://github.com/Anmolgaur7"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex p-3 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:border-primary/50 transition"
              aria-label="GitHub"
            >
              <Github size={24} />
            </motion.a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />

        {/* Bottom footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-foreground/60">
            © {currentYear} Klonix. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-foreground/60">
            <motion.a 
              href="/privacy" 
              whileHover={{ x: 5, color: 'var(--primary)' }}
              className="transition"
            >
              Privacy Policy
            </motion.a>
            <motion.a 
              href="https://github.com/Anmolgaur7" 
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 5, color: 'var(--primary)' }}
              className="transition"
            >
              GitHub
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

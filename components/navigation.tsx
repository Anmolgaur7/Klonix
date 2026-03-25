'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

interface NavigationProps {
  onGetStarted?: () => void;
}

export default function Navigation({ onGetStarted }: NavigationProps) {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/logo.png" alt="Logo" width={160} height={160} className="w-24 md:w-36 h-auto object-contain" />
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Services', href: '/#services' },
            { label: 'Tech', href: '/#tech' },
            { label: 'Contact', href: '/#contact' },
            { label: 'Blog', href: '/blog' }
          ].map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ color: 'var(--primary)' }}
              className="text-foreground/70 transition relative group"
            >
              {item.label}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-primary to-secondary"
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </div>

        <motion.button
          onClick={onGetStarted}
          whileHover={{ scale: 1.05, boxShadow: '0 12px 24px rgba(0, 198, 255, 0.4)' }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-2 bg-gradient-to-r from-primary to-secondary rounded-full text-background font-semibold transition"
        >
          Get Started
        </motion.button>
      </div>
    </motion.nav>
  );
}

'use client';

import { motion } from 'framer-motion';
import Navigation from '@/components/navigation';
import Footer from '@/components/sections/footer';
import { useState } from 'react';

export default function PrivacyPolicy() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  const sections = [
    {
      title: 'Introduction',
      content: 'Klonix ("we", "us", "our" or "Company") operates the klonix.com website and related services. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.'
    },
    {
      title: 'Information Collection and Use',
      content: 'We collect several different types of information for various purposes to provide and improve our Service to you:\n\n• Account information when you register on our platform\n• Communication data when you contact us\n• Technical data about your device and browsing activity\n• Cookie and tracking information'
    },
    {
      title: 'Use of Data',
      content: 'Klonix uses the collected data for various purposes:\n\n• To provide and maintain our Service\n• To notify you about changes to our Service\n• To allow you to participate in interactive features\n• To provide customer support\n• To gather analysis or valuable information so that we can improve our Service\n• To monitor the usage of our Service'
    },
    {
      title: 'Security of Data',
      content: 'The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.'
    },
    {
      title: 'GitHub Integration',
      content: 'If you connect your GitHub account to our service, we may collect information from your GitHub profile including your username, repositories, and contribution history. This information is used solely to enhance your experience on our platform.'
    },
    {
      title: 'Changes to This Privacy Policy',
      content: 'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date at the top of this Privacy Policy.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navigation onGetStarted={() => setShowOnboarding(true)} />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-32 px-6 overflow-hidden">
        {/* Animated background */}
        <motion.div
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute inset-0 opacity-30"
        />

        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Privacy Policy</span>
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-foreground/60 mb-4"
            >
              Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-foreground/70 leading-relaxed text-lg"
            >
              At Klonix, we are committed to protecting your privacy and ensuring you have a positive experience on our platform.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="relative py-24 px-6 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-16"
          >
            {sections.map((section, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group"
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="h-1 bg-gradient-to-r from-primary to-secondary mb-4 rounded-full"
                />
                <h2 className="text-3xl font-bold mb-4 text-foreground group-hover:text-primary transition">
                  {section.title}
                </h2>
                <p className="text-foreground/70 leading-relaxed whitespace-pre-line">
                  {section.content}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mt-24 p-8 rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition"
          >
            <h3 className="text-2xl font-bold mb-4">Questions?</h3>
            <p className="text-foreground/70 mb-4">
              If you have questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:anmolgaur87@gmail.com" className="text-primary hover:underline">
                anmolgaur87@gmail.com
              </a>
            </p>
            <motion.a
              href="https://github.com/Anmolgaur7"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg text-background font-semibold transition hover:shadow-lg hover:shadow-primary/50"
            >
              Visit our GitHub
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

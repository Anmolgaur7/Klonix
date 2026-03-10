'use client';

import { motion } from 'framer-motion';
import Navigation from '@/components/navigation';
import Footer from '@/components/sections/footer';
import BlogComponent from '@/components/sections/blog';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden flex flex-col">
      <Navigation />
      
      <main className="flex-grow pt-24">
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-7xl mx-auto px-6 py-12 text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            All <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Articles</span>
          </h1>
          <p className="text-foreground/70 text-lg max-w-2xl mx-auto">
            Deep dives, tutorials, and insights from our team of experts.
          </p>
        </motion.div> */}

        {/* Reusing the Blog component grid */}
        <div className="pb-24">
          <BlogComponent />
        </div>
      </main>

      <Footer />
    </div>
  );
}

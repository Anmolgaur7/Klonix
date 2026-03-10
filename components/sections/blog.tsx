'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  imageColor: string;
}

const posts: BlogPost[] = [
  {
    id: 1,
    title: 'The Future of Web3 and Decentralized Architecture',
    excerpt: 'Explore how decentralized systems are reshaping the internet and what it means for developers and businesses alike.',
    date: 'Oct 12, 2023',
    readTime: '5 min read',
    category: 'Technology',
    imageColor: 'from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'Building Scalable Systems in the Cloud Era',
    excerpt: 'A comprehensive guide to designing cloud-native applications that can handle millions of users seamlessly.',
    date: 'Nov 05, 2023',
    readTime: '8 min read',
    category: 'Engineering',
    imageColor: 'from-purple-500 to-pink-500'
  },
  {
    id: 3,
    title: 'UI/UX Best Practices for Modern Web Applications',
    excerpt: 'Discover the latest trends and proven strategies for creating user interfaces that captivate and convert.',
    date: 'Dec 02, 2023',
    readTime: '6 min read',
    category: 'Design',
    imageColor: 'from-orange-500 to-red-500'
  },
  {
    id: 4,
    title: 'Mastering Server Components in Next.js 14',
    excerpt: 'A comprehensive guide to leveraging React Server Components for faster page loads and better SEO.',
    date: 'Jan 15, 2024',
    readTime: '7 min read',
    category: 'Engineering',
    imageColor: 'from-emerald-500 to-teal-500'
  },
  {
    id: 5,
    title: 'The Rise of AI-Driven Development Tools',
    excerpt: 'How artificial intelligence is transforming the software development lifecycle and how you can adapt.',
    date: 'Feb 10, 2024',
    readTime: '6 min read',
    category: 'Technology',
    imageColor: 'from-indigo-500 to-violet-500'
  },
  {
    id: 6,
    title: 'Designing Resilient Distributed Systems',
    excerpt: 'Core principles and patterns for building systems that survive partial failures and unpredictable loads.',
    date: 'Mar 01, 2024',
    readTime: '9 min read',
    category: 'Engineering',
    imageColor: 'from-fuchsia-500 to-rose-500'
  }
];

export default function Blog() {
  return (
    <section id="blog" className="relative py-24 px-6 bg-gradient-to-b from-background via-card/10 to-background overflow-hidden">
      {/* Animated background gradient */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 20% 80%, rgba(0, 198, 255, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(123, 47, 247, 0.05) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 20%, rgba(0, 198, 255, 0.05) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(123, 47, 247, 0.05) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 80%, rgba(0, 198, 255, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(123, 47, 247, 0.05) 0%, transparent 50%)'
          ]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute inset-0 opacity-40 pointer-events-none"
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
            <span className="text-primary text-sm font-semibold">Latest Insights</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Blog</span>
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-foreground/60 max-w-2xl mx-auto text-lg"
          >
            Thoughts, stories, and ideas on modern software development.
          </motion.p>
        </motion.div>

        {/* Blog grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {posts.map((post, index) => (
            <Link href={`/blog/${post.id}`} key={post.id}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer h-full"
              >
                <div className="relative h-full flex flex-col">
                  {/* Card hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 blur-xl z-0" />
                  
                  <div className="relative z-10 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 transition duration-300 flex flex-col h-full shadow-lg">
                    {/* Image placeholder */}
                    <div className={`h-32 w-full bg-gradient-to-br ${post.imageColor} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition duration-300" />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="px-3 py-1 bg-background/80 backdrop-blur-md rounded-full text-xs font-semibold text-foreground">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center gap-4 text-xs text-foreground/50 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition duration-300">
                        {post.title}
                      </h3>
                      
                      <p className="text-foreground/70 text-sm leading-relaxed mb-6 flex-grow">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center text-primary text-sm font-semibold mt-auto group-hover:translate-x-2 transition-transform duration-300">
                        Read Article <ArrowRight size={16} className="ml-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>

        {/* Load More Button */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link href="/blog">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(0, 198, 255, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-card border border-primary/30 rounded-full text-foreground font-semibold flex items-center gap-2 hover:bg-primary/10 transition-colors"
            >
              Load More <ArrowRight size={18} className="text-primary" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

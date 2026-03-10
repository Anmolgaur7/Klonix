'use client';

import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  span?: 'col-span-2' | 'row-span-2' | '';
}

const projects: Project[] = [
  {
    id: 1,
    title: 'DeFi Trading Platform',
    description: 'Secure blockchain trading platform with real-time analytics and automated trading bots',
    tags: ['Solidity', 'React', 'Web3'],
    gradient: 'from-blue-600 to-cyan-600',
    span: 'col-span-2'
  },
  {
    id: 2,
    title: 'AI Chat Assistant',
    description: 'Advanced conversational AI with natural language processing and sentiment analysis',
    tags: ['Python', 'TensorFlow', 'Node.js'],
    gradient: 'from-purple-600 to-pink-600',
  },
  {
    id: 3,
    title: 'Mobile E-Commerce',
    description: 'Full-featured shopping app with payment integration and real-time inventory',
    tags: ['Flutter', 'Firebase', 'Stripe'],
    gradient: 'from-orange-600 to-red-600',
  },
  {
    id: 4,
    title: 'Cloud Analytics Dashboard',
    description: 'Real-time data visualization and reporting system with custom metrics',
    tags: ['React', 'AWS', 'D3.js'],
    gradient: 'from-green-600 to-emerald-600',
    span: 'row-span-2'
  },
  {
    id: 5,
    title: 'NFT Marketplace',
    description: 'Decentralized platform for NFT creation, trading, and community building',
    tags: ['Web3', 'IPFS', 'Ethereum'],
    gradient: 'from-indigo-600 to-blue-600',
  },
  {
    id: 6,
    title: 'ML Predictive Analytics',
    description: 'Machine learning models for business intelligence and forecasting',
    tags: ['ML', 'Python', 'PostgreSQL'],
    gradient: 'from-rose-600 to-pink-600',
  },
  {
    id: 7,
    title: 'SaaS Project Management',
    description: 'Collaborative team management tool with real-time updates and integrations',
    tags: ['Next.js', 'PostgreSQL', 'WebSocket'],
    gradient: 'from-cyan-600 to-blue-600',
    span: 'col-span-2'
  },
  {
    id: 8,
    title: 'Mobile Banking App',
    description: 'Secure banking application with biometric authentication and transactions',
    tags: ['React Native', 'Node.js', 'Cryptography'],
    gradient: 'from-green-600 to-teal-600',
  },
  {
    id: 9,
    title: 'Smart Contract Platform',
    description: 'Complete blockchain smart contract infrastructure with testing suite',
    tags: ['Solidity', 'Hardhat', 'Web3.js'],
    gradient: 'from-purple-600 to-indigo-600',
  },
  {
    id: 10,
    title: 'AI Image Generator',
    description: 'Cutting-edge AI image generation service with multiple model options',
    tags: ['Python', 'CUDA', 'FastAPI'],
    gradient: 'from-pink-600 to-red-600',
  },
  {
    id: 11,
    title: 'Real Estate Portal',
    description: 'Advanced real estate marketplace with AR property tours and virtual staging',
    tags: ['React', 'Three.js', 'Firebase'],
    gradient: 'from-orange-600 to-amber-600',
    span: 'col-span-2'
  },
  {
    id: 12,
    title: 'Video Streaming Platform',
    description: 'High-performance streaming platform with adaptive bitrate technology',
    tags: ['WebRTC', 'HLS', 'Redis'],
    gradient: 'from-red-600 to-pink-600',
  },
  {
    id: 13,
    title: 'Healthcare Management',
    description: 'HIPAA-compliant healthcare platform with telemedicine and records management',
    tags: ['HIPAA', 'Node.js', 'PostgreSQL'],
    gradient: 'from-cyan-600 to-green-600',
  },
  {
    id: 14,
    title: 'Supply Chain Tracking',
    description: 'Blockchain-based supply chain transparency and tracking solution',
    tags: ['Blockchain', 'IoT', 'React'],
    gradient: 'from-blue-600 to-purple-600',
  },
  {
    id: 15,
    title: 'EdTech Learning Platform',
    description: 'Interactive learning platform with AI-powered personalized recommendations',
    tags: ['Next.js', 'Machine Learning', 'WebGL'],
    gradient: 'from-indigo-600 to-pink-600',
  },
  {
    id: 16,
    title: 'Social Commerce App',
    description: 'Social media integrated shopping experience with live commerce features',
    tags: ['React', 'Firebase', 'Stripe'],
    gradient: 'from-pink-600 to-purple-600',
    span: 'col-span-2'
  },
  {
    id: 17,
    title: 'Crypto Wallet App',
    description: 'Secure multi-chain cryptocurrency wallet with DeFi integration',
    tags: ['Web3', 'Cryptography', 'React Native'],
    gradient: 'from-yellow-600 to-orange-600',
  },
  {
    id: 18,
    title: 'AI Legal Assistant',
    description: 'AI-powered legal document analysis and contract management system',
    tags: ['GPT-4', 'Python', 'LLM'],
    gradient: 'from-blue-600 to-indigo-600',
  },
  {
    id: 19,
    title: 'Energy Optimization',
    description: 'IoT-based smart energy management system with predictive analytics',
    tags: ['IoT', 'Machine Learning', 'MongoDB'],
    gradient: 'from-green-600 to-emerald-600',
  },
  {
    id: 20,
    title: 'Metaverse Experience',
    description: 'Immersive virtual world platform with avatar creation and social spaces',
    tags: ['Three.js', 'WebSocket', 'Unreal'],
    gradient: 'from-purple-600 to-pink-600',
  },
];

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -8 }}
      className={`relative group rounded-xl overflow-hidden ${project.span}`}
    >
      {/* Background gradient */}
      <motion.div 
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition duration-300`}
        animate={{ opacity: isHovered ? 0.25 : 0 }}
      />
      
      <motion.div 
        className="relative h-full min-h-96 p-8 rounded-xl border border-border/30 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition overflow-hidden flex flex-col justify-between group-hover:shadow-2xl group-hover:shadow-primary/10"
        animate={{ borderColor: isHovered ? 'rgba(0, 198, 255, 0.6)' : 'rgba(42, 42, 52, 0.3)' }}
      >
        {/* Border animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 0.15 : 0 }}
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30"
        />

        <div className="relative z-10">
          {/* Title */}
          <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-foreground/70 text-sm mb-6 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tags and link */}
        <div className="relative z-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, idx) => (
              <motion.span
                key={idx}
                whileHover={{ scale: 1.05, boxShadow: '0 4px 12px rgba(0, 198, 255, 0.3)' }}
                className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition cursor-default"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <motion.div
            animate={{ x: isHovered ? 10 : 0 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-4 transition-all cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            View Project
            <motion.div
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ExternalLink size={18} />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6 bg-background">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">20 Projects</span> Delivered
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Cutting-edge solutions across Web, Mobile, Blockchain, and AI
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid md:grid-cols-3 gap-6 auto-rows-max">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

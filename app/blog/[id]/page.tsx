'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import Navigation from '@/components/navigation';
import Footer from '@/components/sections/footer';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

// Re-using the same blog post data structure
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  imageColor: string;
  author: string;
}

const posts: BlogPost[] = [
  {
    id: 1,
    title: 'The Future of Web3 and Decentralized Architecture',
    excerpt: 'Explore how decentralized systems are reshaping the internet and what it means for developers and businesses alike.',
    content: `
      Web3 is no longer just a buzzword; it's a fundamental shift in how we architect applications and manage data ownership. Decentralized systems are moving from experimental proof-of-concepts to robust, production-ready infrastructure that powers everything from finance to social media.
      
      ## The Problem with Centralization
      In the traditional Web2 model, a few large tech companies hold monopolies over user data, content distribution, and infrastructure. This creates single points of failure, privacy concerns, and limits innovation by trapping developers in walled gardens.

      ## How Web3 Solves This
      By utilizing blockchain technology, smart contracts, and decentralized storage systems like IPFS, Web3 allows us to build trustless applications. Users own their data through cryptographic keys, and application logic runs transparently on decentralized networks.

      Key components of modern decentralized architecture include:
      - **Smart Contracts**: Self-executing code that runs on the blockchain.
      - **Decentralized Storage**: Peer-to-peer file systems that prevent censorship and data loss.
      - **Zero-Knowledge Proofs**: Cryptographic methods that allow users to prove they know something without revealing the information itself, crucial for privacy.

      The transition will take time, but the foundation is being laid rapidly. Developers who understand these decentralized paradigms will be at the forefront of the next era of the internet.
    `,
    date: 'Oct 12, 2023',
    readTime: '5 min read',
    category: 'Technology',
    imageColor: 'from-blue-500 to-cyan-500',
    author: 'Anmol Gaur'
  },
  {
    id: 2,
    title: 'Building Scalable Systems in the Cloud Era',
    excerpt: 'A comprehensive guide to designing cloud-native applications that can handle millions of users seamlessly.',
    content: `
      Scaling an application to handle millions of concurrent users requires more than just throwing hardware at the problem. It requires a fundamental understanding of cloud-native architecture patterns and avoiding common bottlenecks.

      ## Microservices vs. Monoliths
      While starting with a monolith is often the right choice for rapid iteration, breaking it down into microservices becomes necessary as the team and traffic grow. Microservices allow for independent scaling of different parts of the application and isolated fault tolerance.

      ## Effective Caching Strategies
      The fastest database query is the one you never make. Implementing multi-tiered caching is critical for scale:
      1. **Client-side caching**: Using browser cache and local storage.
      2. **CDN edge caching**: Serving static assets globally.
      3. **Application memory caching**: Redis or Memcached for frequently accessed data.
      4. **Database query caching**: Materialized views and query result caching.

      ## Asynchronous Processing
      Never block the main thread. Heavy computations, sending emails, or calling slow third-party APIs should be offloaded to message queues (like RabbitMQ or Kafka) and processed asynchronously by worker services.

      By combining these patterns with automated scaling policies in AWS or Azure, you can build systems that effortlessly handle traffic spikes without manual intervention.
    `,
    date: 'Nov 05, 2023',
    readTime: '8 min read',
    category: 'Engineering',
    imageColor: 'from-purple-500 to-pink-500',
    author: 'Akhil'
  },
  {
    id: 3,
    title: 'UI/UX Best Practices for Modern Web Applications',
    excerpt: 'Discover the latest trends and proven strategies for creating user interfaces that captivate and convert.',
    content: `
      A great user interface is invisible. It allows users to accomplish their goals so frictionlessly that they never even think about the design. Achieving this requires a deep understanding of psychology, accessibility, and modern design systems.

      ## The Power of Micro-interactions
      Micro-interactions are the small, subtle animations that provide feedback. A button that slightly depresses when clicked, or a success checkmark that draws itself. These details make an application feel alive and responsive, building trust with the user.

      ## Designing for Accessibility First
      Accessibility shouldn't be an afterthought or a compliance checklist. High-contrast text, keyboard navigability, and screen-reader support actually improve the experience for everyone, not just those with disabilities. 

      ## Dark Mode and Theming
      Dark mode is now an expectation, not a feature. But it's not simply inverting colors. True dark mode requires carefully selecting unsaturated colors to reduce eye strain, and adjusting shadows and elevation to maintain depth perception when everything is dark.

      At Klonix, we believe that world-class engineering means nothing if the end-user can't figure out how to use the product. Design and engineering must work in perfect harmony.
    `,
    date: 'Dec 02, 2023',
    readTime: '6 min read',
    category: 'Design',
    imageColor: 'from-orange-500 to-red-500',
    author: 'Klonix Design Team'
  },
  {
    id: 4,
    title: 'Mastering Server Components in Next.js 14',
    excerpt: 'A comprehensive guide to leveraging React Server Components for faster page loads and better SEO.',
    content: `
      Web performance has never been more critical. With the introduction of React Server Components (RSC) and the Next.js App Router, the paradigm of building React applications has shifted fundamentally.

      ## Client vs. Server Boundaries
      Traditionally, React components were rendered entirely on the client, leading to large JavaScript bundles and slower hydration. RSC allows us to render static parts of the UI exclusively on the server, sending zero JavaScript to the browser for those components.

      This forces developers to deliberately choose where the client/server boundary lies using the 'use client' directive. This mental model shift ensures that interactive components are decoupled from static content.

      ## Data Fetching at the Edge
      By combining RSC with edge computing, we can fetch data directly at the server level safely and natively using standard async/await. We no longer need cumbersome useEffect hooks to manage loading states for initial data.

      Server Components represent a massive leap forward in React's evolution, marrying the best parts of traditional server-rendered apps with the interactivity of SPAs.
    `,
    date: 'Jan 15, 2024',
    readTime: '7 min read',
    category: 'Engineering',
    imageColor: 'from-emerald-500 to-teal-500',
    author: 'Akash Garg'
  },
  {
    id: 5,
    title: 'The Rise of AI-Driven Development Tools',
    excerpt: 'How artificial intelligence is transforming the software development lifecycle and how you can adapt.',
    content: `
      Artificial Intelligence is shifting from an experimental novelty to an indispensable tool in the software engineering toolbox. AI pair programmers and code generation models are fundamentally altering how we write, debug, and review code.

      ## Amplifying Human Potential
      The goal of AI in software development isn't to replace engineers, but to amplify their output. By automating boilerplate generation, suggesting test cases, and acting as an intelligent rubber duck for debugging, AI allows developers to focus on higher-level system architecture and business logic.

      ## Context is King
      The effectiveness of modern AI coding assistants is entirely reliant on the context they are provided. Tools that can ingest the entire codebase, understand project-specific abstractions, and align with an organization's stylistic guidelines will vastly outperform generic chat models.

      At Klonix, we integrate AI into every stage of our development lifecycle, significantly accelerating our velocity while maintaining extremely high code quality.
    `,
    date: 'Feb 10, 2024',
    readTime: '6 min read',
    category: 'Technology',
    imageColor: 'from-indigo-500 to-violet-500',
    author: 'Anmol Gaur'
  },
  {
    id: 6,
    title: 'Designing Resilient Distributed Systems',
    excerpt: 'Core principles and patterns for building systems that survive partial failures and unpredictable loads.',
    content: `
      In modern software architecture, failure is not an anomaly—it's an expectation. Designing resilient distributed systems means embracing failure and engineering your applications to degrade gracefully rather than crash catastrophically.

      ## Circuit Breakers and Retries
      When integrating with third-party APIs or microservices, network timeouts and temporary outages are inevitable. Implementing exponential backoff retries and circuit breaker patterns prevents cascading failures across your infrastructure.

      ## Idempotency is Mandatory
      In distributed systems, requests may be duplicated due to network partitions or client retries. Designing APIs to be idempotent—ensuring that making the same request multiple times has the same outcome as making it once—is critical, especially for financial transactions or state mutations.

      ## Observability as a Foundation
      You cannot fix what you cannot see. Comprehensive distributed tracing, structured logging, and real-time metrics are non-negotiable prerequisites for operating reliable systems at scale.
    `,
    date: 'Mar 01, 2024',
    readTime: '9 min read',
    category: 'Engineering',
    imageColor: 'from-fuchsia-500 to-rose-500',
    author: 'Akhil'
  }
];

export default function BlogPost() {
  const params = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    // In a real app, this would be an API fetch
    const id = Number(params?.id);
    const foundPost = posts.find(p => p.id === id);
    if (foundPost) {
      setPost(foundPost);
    }
  }, [params]);

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <main className="flex-grow pt-32 pb-24">
        <article className="max-w-4xl mx-auto px-6">
          {/* Back button */}
          <Link href="/blog" className="inline-flex items-center text-foreground/60 hover:text-primary transition-colors mb-8 group">
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Articles
          </Link>

          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-semibold">
                {post.category}
              </span>
              <div className="flex items-center gap-4 text-sm text-foreground/50">
                <div className="flex items-center gap-1.5">
                  <Calendar size={16} />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={16} />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold leading-tight mb-8"
            >
              {post.title}
            </motion.h1>

            <div className="flex items-center justify-between border-t border-b border-border/30 py-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary p-0.5">
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center font-bold text-lg">
                    {post.author.charAt(0)}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-foreground">{post.author}</div>
                  <div className="text-sm text-foreground/50">Author</div>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="prose prose-lg prose-invert max-w-none 
              prose-headings:text-foreground prose-headings:font-bold prose-headings:mt-12 prose-headings:mb-6
              prose-p:text-foreground/80 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground prose-strong:font-bold
              prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-6 prose-ul:text-foreground/80
              prose-li:mb-2
            "
            dangerouslySetInnerHTML={{ 
              __html: post.content
                // Very basic markdown parsing for bold and headings
                .replace(/^## (.*$)/gim, '<h2>$1</h2>')
                .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
                .replace(/^- (.*$)/gim, '<li>$1</li>')
                .replace(/(<li>[\s\S]*<\/li>)/, '<ul>$1</ul>')
                .split('\n\n').map(p => {
                  if (p.trim().startsWith('<h') || p.trim().startsWith('<ul')) return p;
                  return p.trim() ? `<p>${p.trim()}</p>` : '';
                }).join('')
            }}
          />

          {/* Article Footer */}
          <div className="mt-16 pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex gap-4">
              <span className="px-4 py-2 bg-card rounded-full text-sm font-medium border border-border">{post.category}</span>
              <span className="px-4 py-2 bg-card rounded-full text-sm font-medium border border-border">Insights</span>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

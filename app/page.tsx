'use client';

import { useState } from 'react';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import WhyKlonix from '@/components/sections/why-klonix';
import TechStack from '@/components/sections/tech-stack';
import Blog from '@/components/sections/blog';
import Contact from '@/components/sections/contact';
import Footer from '@/components/sections/footer';
import Navigation from '@/components/navigation';
import OnboardingModal from '@/components/onboarding-modal';

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navigation onGetStarted={() => setShowOnboarding(true)} />
      <Hero onGetStarted={() => setShowOnboarding(true)} />
      <Services />
      <WhyKlonix />
      <TechStack />
      <Blog />
      <Contact />
      <Footer />
      <OnboardingModal 
        isOpen={showOnboarding} 
        onClose={() => setShowOnboarding(false)} 
      />
    </div>
  );
}

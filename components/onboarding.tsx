'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, CheckCircle2, Loader2 } from 'lucide-react';

interface OnboardingProps {
  onComplete: (data: { email: string; name: string; company: string; service: string }) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: ''
  });

  const services = [
    { id: 'web', label: 'Web Development', icon: '🌐' },
    { id: 'mobile', label: 'Mobile App', icon: '📱' },
    { id: 'blockchain', label: 'Blockchain', icon: '⛓️' },
    { id: 'ai', label: 'AI Solutions', icon: '🤖' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleServiceSelect = (serviceId: string) => {
    setFormData(prev => ({ ...prev, service: serviceId }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setLoading(false);
    onComplete(formData);
  };

  const isStep1Valid = formData.name && formData.email;
  const isStep2Valid = formData.service;
  const isStep3Valid = formData.company;

  return (
    <div className="fixed inset-0 bg-background z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Animated background with floating elements */}
      <div className="absolute inset-0 opacity-40 overflow-hidden">
        <div 
          className="w-full h-full"
          style={{
            background: 'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(123, 47, 247, 0.15) 0%, transparent 50%)',
            animation: 'gradient-shift 8s ease infinite'
          }}
        />
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
        />
      </div>

      {/* Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-2xl w-full"
      >
        {/* Form card */}
        <div className="bg-card/80 backdrop-blur-xl border border-primary/20 rounded-2xl p-8 md:p-12 shadow-2xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Welcome to Klonix
            </h1>
            <p className="text-foreground/60 text-lg">
              Let's get started on your next big project
            </p>
          </motion.div>

          {/* Progress indicator */}
          <div className="flex gap-2 mb-12">
            {[1, 2, 3].map((num) => (
              <motion.div
                key={num}
                animate={{
                  backgroundColor: step >= num ? 'var(--primary)' : 'var(--muted)',
                  width: step === num ? '48px' : '12px'
                }}
                transition={{ duration: 0.3 }}
                className="h-1 rounded-full"
              />
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Contact Info */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold mb-8">Tell us about yourself</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold mb-3 text-foreground">Full Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Anmol Gaur"
                      className="w-full px-5 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-3 text-foreground">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-primary/50" size={20} />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="anmolgaur87@gmail.com"
                        className="w-full pl-12 pr-5 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={!isStep1Valid}
                  className="w-full mt-10 py-3 px-6 bg-gradient-to-r from-primary to-secondary rounded-lg text-background font-semibold hover:shadow-2xl hover:shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition transform hover:scale-105"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* Step 2: Service Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold mb-8">What service interests you?</h2>

                <div className="grid grid-cols-2 gap-4 mb-10">
                  {services.map((service) => (
                    <motion.button
                      key={service.id}
                      type="button"
                      onClick={() => handleServiceSelect(service.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        formData.service === service.id
                          ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                          : 'border-border/50 bg-background/50 hover:border-primary/30'
                      }`}
                    >
                      <div className="text-3xl mb-2">{service.icon}</div>
                      <div className="text-sm font-semibold text-foreground">{service.label}</div>
                    </motion.button>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 px-6 border border-primary/30 rounded-lg text-foreground font-semibold hover:bg-primary/10 transition"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    disabled={!isStep2Valid}
                    className="flex-1 py-3 px-6 bg-gradient-to-r from-primary to-secondary rounded-lg text-background font-semibold hover:shadow-2xl hover:shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Company Info */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-2xl font-bold mb-8">Final step</h2>

                <div>
                  <label className="block text-sm font-semibold mb-3 text-foreground">Company Name</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    placeholder="Your Company"
                    className="w-full px-5 py-3 rounded-lg bg-background/50 border border-border/50 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition"
                  />
                </div>

                <div className="mt-10 p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-sm text-foreground/70">
                    You're all set! We'll send you exclusive updates and project opportunities at <span className="text-primary font-semibold">{formData.email}</span>
                  </p>
                </div>

                <div className="flex gap-4 mt-10">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 px-6 border border-primary/30 rounded-lg text-foreground font-semibold hover:bg-primary/10 transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!isStep3Valid || loading}
                    className="flex-1 py-3 px-6 bg-gradient-to-r from-primary to-secondary rounded-lg text-background font-semibold hover:shadow-2xl hover:shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Setting up...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={20} />
                        Get Started
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </form>

          {/* Footer text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mt-8 text-xs text-foreground/50"
          >
            We respect your privacy. We'll never share your information.
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}

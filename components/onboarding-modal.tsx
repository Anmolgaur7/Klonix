'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    timeline: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          onClose();
          setStep(1);
          setSubmitted(false);
          setFormData({ name: '', email: '', company: '', service: '', budget: '', timeline: '' });
        }, 3000);
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  const stepVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={e => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-card/90 backdrop-blur-xl border border-border/30 rounded-2xl overflow-hidden"
          >
            {/* Animated background */}
            <div className="absolute inset-0 opacity-30 pointer-events-none">
              <div 
                style={{
                  background: 'radial-gradient(circle at 20% 50%, rgba(0, 198, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(123, 47, 247, 0.1) 0%, transparent 50%)',
                  animation: 'gradient-shift 8s ease infinite'
                }}
              />
            </div>

            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-2 hover:bg-primary/20 rounded-lg transition"
            >
              <X size={24} className="text-foreground/70" />
            </motion.button>

            {/* Content */}
            <div className="relative z-10 p-8 md:p-12">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 0.6 }}
                  >
                    <CheckCircle size={64} className="text-primary mb-4" />
                  </motion.div>
                  <h2 className="text-3xl font-bold mb-2">Thank You!</h2>
                  <p className="text-foreground/70 text-lg">Your inquiry has been sent. We'll contact you soon at <span className="text-primary font-semibold">{formData.email}</span></p>
                </motion.div>
              ) : (
                <>
                  {/* Progress bar */}
                  <div className="mb-8">
                    <div className="flex justify-between mb-4">
                      {[1, 2, 3].map(s => (
                        <motion.div
                          key={s}
                          className={`h-2 flex-1 mx-1 rounded-full transition ${
                            s <= step ? 'bg-primary' : 'bg-muted'
                          }`}
                          animate={{ width: s <= step ? '100%' : '100%' }}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-foreground/60">Step {step} of 3</p>
                  </div>

                  {/* Step content */}
                  <AnimatePresence mode="wait">
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        variants={stepVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <h2 className="text-3xl font-bold mb-2">Let's Get Started</h2>
                        <p className="text-foreground/70 mb-8">Tell us about yourself and your project</p>
                        
                        <div className="space-y-4">
                          <input
                            type="text"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/30 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary transition"
                          />
                          <input
                            type="email"
                            placeholder="your@email.com"
                            value={formData.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/30 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary transition"
                          />
                          <input
                            type="text"
                            placeholder="Company Name"
                            value={formData.company}
                            onChange={(e) => handleInputChange('company', e.target.value)}
                            className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/30 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary transition"
                          />
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div
                        key="step2"
                        variants={stepVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <h2 className="text-3xl font-bold mb-2">What's Your Project About?</h2>
                        <p className="text-foreground/70 mb-8">Select the service that best fits your needs</p>
                        
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { id: 'web', label: 'Web Development', icon: '🌐' },
                            { id: 'mobile', label: 'Mobile App', icon: '📱' },
                            { id: 'blockchain', label: 'Blockchain', icon: '⛓️' },
                            { id: 'ai', label: 'AI Solution', icon: '🤖' }
                          ].map(service => (
                            <motion.button
                              key={service.id}
                              onClick={() => handleInputChange('service', service.id)}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className={`p-4 rounded-lg border-2 transition flex flex-col items-center gap-2 ${
                                formData.service === service.id
                                  ? 'border-primary bg-primary/10'
                                  : 'border-border/30 bg-background/30 hover:border-primary/50'
                              }`}
                            >
                              <span className="text-2xl">{service.icon}</span>
                              <span className="text-sm font-semibold">{service.label}</span>
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div
                        key="step3"
                        variants={stepVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                      >
                        <h2 className="text-3xl font-bold mb-2">Project Details</h2>
                        <p className="text-foreground/70 mb-8">Help us understand your timeline and budget</p>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-semibold mb-2">Budget Range</label>
                            <select
                              value={formData.budget}
                              onChange={(e) => handleInputChange('budget', e.target.value)}
                              className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/30 text-foreground focus:outline-none focus:border-primary transition"
                            >
                              <option value="">Select a range</option>
                              <option value="5k-10k">$5k - $10k</option>
                              <option value="10k-25k">$10k - $25k</option>
                              <option value="25k-50k">$25k - $50k</option>
                              <option value="50k+">$50k+</option>
                            </select>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-semibold mb-2">Timeline</label>
                            <select
                              value={formData.timeline}
                              onChange={(e) => handleInputChange('timeline', e.target.value)}
                              className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border/30 text-foreground focus:outline-none focus:border-primary transition"
                            >
                              <option value="">Select timeline</option>
                              <option value="urgent">ASAP (1-2 weeks)</option>
                              <option value="1-month">1-2 months</option>
                              <option value="2-3-months">2-3 months</option>
                              <option value="flexible">Flexible</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation buttons */}
                  <div className="flex gap-4 mt-8">
                    {step > 1 && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setStep(step - 1)}
                        className="flex-1 px-6 py-3 rounded-lg border border-border/30 text-foreground font-semibold hover:bg-primary/10 transition"
                      >
                        Back
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        if (step < 3) setStep(step + 1);
                        else handleSubmit();
                      }}
                      disabled={loading}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-background font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50"
                    >
                      {loading ? 'Sending...' : step === 3 ? 'Send Inquiry' : 'Next'}
                      {step === 3 && !loading && <Send className="inline ml-2" size={18} />}
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

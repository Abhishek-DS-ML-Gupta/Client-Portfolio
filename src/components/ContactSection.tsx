import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Shield, Mail, MessageSquare, Fingerprint, X, CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Replace with your actual Formspree form ID (not your email)
// To get your form ID:
// 1. Go to https://formspree.io/
// 2. Create an account or sign in
// 3. Create a new form
// 4. Formspree will give you a form ID (like "xqkjbvzq")
// 5. Replace the placeholder below with your actual form ID
const FORMSPREE_FORM_ID = 'xpwdvrkz'; 

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessCard, setShowSuccessCard] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send form data to Formspree using form ID
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        // Reset form
        setFormData({ name: '', email: '', company: '', message: '' });
        // Show success card
        setShowSuccessCard(true);
        
        // Auto-hide card after 5 seconds
        setTimeout(() => {
          setShowSuccessCard(false);
        }, 5000);
      } else {
        // Handle error
        const errorData = await response.json();
        console.error(`Failed to send message: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      // Network or other error
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Set up animations
  useEffect(() => {
    if (sectionRef.current) {
      // Background morphing animation
      gsap.to(bgRef.current, {
        borderRadius: "20% 80% 30% 70% / 80% 20% 70% 20%",
        scale: 1.05,
        rotation: 3,
        duration: 2,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
        }
      });

      // Reset shape when leaving the section
      gsap.to(bgRef.current, {
        borderRadius: "0%",
        scale: 1,
        rotation: 0,
        duration: 2,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom center",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Animate form elements
      const formElements = sectionRef.current.querySelectorAll('.form-element');
      formElements.forEach((el, index) => {
        gsap.fromTo(el, 
          { 
            opacity: 0, 
            y: 30,
            x: -10
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      });

      // Animate contact cards
      const contactCards = sectionRef.current.querySelectorAll('.contact-card');
      contactCards.forEach((card, index) => {
        gsap.fromTo(card, 
          { 
            opacity: 0, 
            y: 50,
            rotationY: 15,
            transformPerspective: 1000
          },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 0.8,
            delay: index * 0.2,
            ease: "back.out(1.2)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      });

      // Animate consultation list
      const listItems = sectionRef.current.querySelectorAll('.consultation-item');
      listItems.forEach((item, index) => {
        gsap.fromTo(item, 
          { 
            opacity: 0, 
            x: -20
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none none"
            }
          }
        );
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const buttonHoverVariants = {
    rest: { scale: 1 },
    hover: { 
      scale: 1.05,
      transition: { duration: 0.3 }
    }
  };

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="py-20 relative min-h-screen overflow-hidden"
      style={{ backgroundColor: '#0A1117' }}
    >
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0, 207, 255, 0.3), transparent)' }}></div>
      
      {/* Background morphing element */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(0, 207, 255, 0.1) 0%, rgba(0, 207, 255, 0.05) 50%, rgba(10, 17, 23, 0) 100%)',
          transition: 'all 2s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      ></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-glow">
              Secure <motion.span 
                className="text-accent"
                style={{ color: '#00CFFF' }}
                whileHover={{ 
                  scale: 1.05,
                  textShadow: '0 0 8px rgba(0, 207, 255, 0.5)',
                  transition: { duration: 0.3 }
                }}
              >
                Contact
              </motion.span>
            </h2>
            <motion.p 
              className="text-2xl md:text-3xl font-light mb-8 max-w-2xl mx-auto"
              style={{ color: '#00CFFF' }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
            >
              "Let's protect what matters most."
            </motion.p>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left side - Contact form */}
            <div className="space-y-6">
              {/* Success Card */}
              {showSuccessCard && (
                <motion.div 
                  className="p-6 rounded-xl mb-6"
                  style={{
                    background: 'rgba(10, 17, 23, 0.6)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 207, 255, 0.3)',
                    boxShadow: '0 4px 16px 0 rgba(0, 207, 255, 0.1)'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ background: 'rgba(0, 207, 255, 0.2)' }}
                      >
                        <span className="text-xl">😊</span>
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold font-orbitron" style={{ color: '#00CFFF' }}>
                          Message Sent Successfully!
                        </h3>
                        <button 
                          className="p-1 rounded-full"
                          style={{ color: '#00CFFF' }}
                          onClick={() => setShowSuccessCard(false)}
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="mt-2 text-muted-foreground">
                        Thank you for reaching out. I'll get back to you as soon as possible.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <motion.div 
                className="p-8 rounded-xl form-element"
                style={{
                  background: 'rgba(10, 17, 23, 0.6)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(0, 207, 255, 0.2)',
                  boxShadow: '0 4px 16px 0 rgba(0, 207, 255, 0.05)'
                }}
                whileHover={{ 
                  borderColor: 'rgba(0, 207, 255, 0.4)',
                  boxShadow: '0 6px 20px 0 rgba(0, 207, 255, 0.1)'
                }}
                transition={{ duration: 0.5 }}
              >
                {/* Terminal header */}
                <div className="flex items-center space-x-2 mb-6 pb-4" style={{ borderBottom: '1px solid rgba(0, 207, 255, 0.2)' }}>
                  <Shield className="w-5 h-5" style={{ color: '#00CFFF' }} />
                  <span className="font-jetbrains text-sm" style={{ color: '#00CFFF' }}>encrypted_communication.secure</span>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <div className="space-y-2 form-element">
                    <label className="block font-jetbrains text-sm text-muted-foreground">
                      Name *
                    </label>
                    <motion.input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all duration-300 font-jetbrains"
                      style={{
                        background: 'rgba(10, 17, 23, 0.5)',
                        border: '1px solid rgba(0, 207, 255, 0.2)',
                        color: '#fff'
                      }}
                      placeholder="Your name"
                      whileFocus={{ 
                        borderColor: 'rgba(0, 207, 255, 0.6)',
                        boxShadow: '0 0 5px rgba(0, 207, 255, 0.1)'
                      }}
                    />
                  </div>
                  
                  {/* Email field */}
                  <div className="space-y-2 form-element">
                    <label className="block font-jetbrains text-sm text-muted-foreground">
                      Email *
                    </label>
                    <motion.input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all duration-300 font-jetbrains"
                      style={{
                        background: 'rgba(10, 17, 23, 0.5)',
                        border: '1px solid rgba(0, 207, 255, 0.2)',
                        color: '#fff'
                      }}
                      placeholder="your@email.com"
                      whileFocus={{ 
                        borderColor: 'rgba(0, 207, 255, 0.6)',
                        boxShadow: '0 0 5px rgba(0, 207, 255, 0.1)'
                      }}
                    />
                  </div>
                  
                  {/* Company field */}
                  <div className="space-y-2 form-element">
                    <label className="block font-jetbrains text-sm text-muted-foreground">
                      Company/Organization
                    </label>
                    <motion.input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all duration-300 font-jetbrains"
                      style={{
                        background: 'rgba(10, 17, 23, 0.5)',
                        border: '1px solid rgba(0, 207, 255, 0.2)',
                        color: '#fff'
                      }}
                      placeholder="Your organization"
                      whileFocus={{ 
                        borderColor: 'rgba(0, 207, 255, 0.6)',
                        boxShadow: '0 0 5px rgba(0, 207, 255, 0.1)'
                      }}
                    />
                  </div>
                  
                  {/* Message field */}
                  <div className="space-y-2 form-element">
                    <label className="block font-jetbrains text-sm text-muted-foreground">
                      Message *
                    </label>
                    <motion.textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg focus:outline-none transition-all duration-300 font-jetbrains resize-none"
                      style={{
                        background: 'rgba(10, 17, 23, 0.5)',
                        border: '1px solid rgba(0, 207, 255, 0.2)',
                        color: '#fff'
                      }}
                      placeholder="Describe your cybersecurity needs or questions..."
                      whileFocus={{ 
                        borderColor: 'rgba(0, 207, 255, 0.6)',
                        boxShadow: '0 0 5px rgba(0, 207, 255, 0.1)'
                      }}
                    />
                  </div>
                  
                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full px-6 py-4 rounded-lg font-jetbrains font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background: 'rgba(10, 17, 23, 0.6)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      border: '1px solid rgba(0, 207, 255, 0.3)',
                      color: '#00CFFF',
                      boxShadow: '0 4px 16px 0 rgba(0, 207, 255, 0.05)'
                    }}
                    whileHover={{ 
                      scale: 1.02,
                      background: 'rgba(0, 207, 255, 0.2)',
                      borderColor: 'rgba(0, 207, 255, 0.6)',
                      boxShadow: '0 0 10px rgba(0, 207, 255, 0.15)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    variants={buttonHoverVariants}
                    initial="rest"
                  >
                    <div className="flex items-center justify-center space-x-2">
                      {isSubmitting ? (
                        <>
                          <Fingerprint className="w-5 h-5 animate-spin" style={{ color: '#00CFFF' }} />
                          <span>Encrypting & Sending...</span>
                        </>
                      ) : (
                        <>
                          <motion.div
                            whileHover={{ 
                              x: 5,
                              transition: { duration: 0.3 }
                            }}
                          >
                            <Send className="w-5 h-5" style={{ color: '#00CFFF' }} />
                          </motion.div>
                          <span>Send Secure Message</span>
                        </>
                      )}
                    </div>
                  </motion.button>
                </form>
                
                {/* Security note */}
                <motion.div 
                  className="mt-6 p-4 rounded-lg"
                  style={{
                    background: 'rgba(0, 207, 255, 0.1)',
                    border: '1px solid rgba(0, 207, 255, 0.2)'
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    borderColor: 'rgba(0, 207, 255, 0.4)'
                  }}
                >
                  <div className="flex items-center space-x-2 text-xs font-jetbrains" style={{ color: '#00CFFF' }}>
                    <Shield className="w-4 h-4" />
                    <span>End-to-end encrypted • PGP available upon request</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
            
            {/* Right side - Contact info and additional options */}
            <div className="space-y-8">
              {/* Quick contact options */}
              <div className="space-y-4">
                <motion.h3 
                  className="font-orbitron text-xl font-bold mb-6"
                  style={{ color: '#00CFFF' }}
                  whileHover={{ 
                    x: 5,
                    transition: { duration: 0.2 }
                  }}
                >
                  Alternative Contact Methods
                </motion.h3>
                
                <motion.div 
                  className="p-6 rounded-xl contact-card cursor-pointer"
                  style={{
                    background: 'rgba(10, 17, 23, 0.6)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 207, 255, 0.2)',
                    boxShadow: '0 4px 16px 0 rgba(0, 207, 255, 0.05)'
                  }}
                  whileHover={{ 
                    y: -10,
                    borderColor: 'rgba(0, 207, 255, 0.4)',
                    boxShadow: '0 6px 20px 0 rgba(0, 207, 255, 0.1)'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center space-x-4">
                    <motion.div 
                      className="p-3 rounded-lg flex-shrink-0"
                      style={{ background: 'rgba(0, 207, 255, 0.1)' }}
                      whileHover={{ 
                        background: 'rgba(0, 207, 255, 0.2)',
                        rotate: 5,
                        scale: 1.1
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <Mail className="w-6 h-6" style={{ color: '#00CFFF' }} />
                    </motion.div>
                    <div>
                      <motion.h4 
                        className="font-jetbrains font-semibold mb-1"
                        style={{ color: '#00CFFF' }}
                        whileHover={{ 
                          x: 5,
                          transition: { duration: 0.2 }
                        }}
                      >
                        Direct Email
                      </motion.h4>
                      <p className="text-sm text-muted-foreground">amansg710@gmail.com</p>
                      <p className="text-xs mt-1" style={{ color: '#00CFFF' }}>Response within 24 hours</p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="p-6 rounded-xl contact-card cursor-pointer"
                  style={{
                    background: 'rgba(10, 17, 23, 0.6)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 207, 255, 0.2)',
                    boxShadow: '0 4px 16px 0 rgba(0, 207, 255, 0.05)'
                  }}
                  whileHover={{ 
                    y: -10,
                    borderColor: 'rgba(0, 207, 255, 0.4)',
                    boxShadow: '0 6px 20px 0 rgba(0, 207, 255, 0.1)'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center space-x-4">
                    <motion.div 
                      className="p-3 rounded-lg flex-shrink-0"
                      style={{ background: 'rgba(0, 207, 255, 0.1)' }}
                      whileHover={{ 
                        background: 'rgba(0, 207, 255, 0.2)',
                        rotate: -5,
                        scale: 1.1
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <MessageSquare className="w-6 h-6" style={{ color: '#00CFFF' }} />
                    </motion.div>
                    <div>
                      <motion.h4 
                        className="font-jetbrains font-semibold mb-1"
                        style={{ color: '#00CFFF' }}
                        whileHover={{ 
                          x: 5,
                          transition: { duration: 0.2 }
                        }}
                      >
                        Emergency Consultation
                      </motion.h4>
                      <p className="text-sm text-muted-foreground">For urgent security incidents</p>
                      <p className="text-xs mt-1" style={{ color: '#00CFFF' }}>24/7 availability for existing clients</p>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Consultation types */}
              <motion.div 
                className="p-6 rounded-xl"
                style={{
                  background: 'rgba(10, 17, 23, 0.6)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(0, 207, 255, 0.2)',
                  boxShadow: '0 4px 16px 0 rgba(0, 207, 255, 0.05)'
                }}
                whileHover={{ 
                  borderColor: 'rgba(0, 207, 255, 0.4)',
                  boxShadow: '0 6px 20px 0 rgba(0, 207, 255, 0.1)'
                }}
                transition={{ duration: 0.5 }}
              >
                <motion.h4 
                  className="font-orbitron font-bold mb-4"
                  style={{ color: '#00CFFF' }}
                  whileHover={{ 
                    x: 5,
                    transition: { duration: 0.2 }
                  }}
                >
                  Consultation Types
                </motion.h4>
                <ul className="space-y-3 text-sm">
                  {[
                    { text: "Strategic Security Assessment (2-4 weeks)", color: '#00CFFF' },
                    { text: "Privacy Audit & Optimization (1-2 weeks)", color: '#081620' },
                    { text: "Incident Response & Recovery (Immediate)", color: '#081620' },
                    { text: "Team Training & Workshops (Ongoing)", color: '#00CFFF' }
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-center space-x-2 consultation-item"
                      whileHover={{ 
                        x: 5,
                        transition: { duration: 0.2 }
                      }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="text-muted-foreground">{item.text}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              
              {/* Verification badge */}
              <motion.div 
                className="text-center p-4 rounded-lg"
                style={{
                  background: 'rgba(0, 207, 255, 0.1)',
                  border: '1px solid rgba(0, 207, 255, 0.2)'
                }}
                whileHover={{ 
                  scale: 1.02,
                  borderColor: 'rgba(0, 207, 255, 0.4)'
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <Fingerprint className="w-5 h-5" style={{ color: '#00CFFF' }} />
                  <span className="font-jetbrains text-sm" style={{ color: '#00CFFF' }}>Verified Security Professional</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  CISSP • CEH • GCIH Certified
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom styles */}
      <style>{`
        .text-glow {
          text-shadow: 0 0 5px #00CFFF, 0 0 10px #00CFFF;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </section>
  );
};
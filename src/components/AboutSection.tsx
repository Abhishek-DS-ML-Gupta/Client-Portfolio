import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, Users, BookOpen, Award, Target, Lock, UserCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const highlights = [
    {
      icon: Shield,
      title: "Cybersecurity Manager",
      description: "Delivering strategic risk services across financial services, healthcare, government, and professional services in London"
    },
    {
      icon: Target,
      title: "High-Stakes Protection",
      description: "Specialized in protecting executives, political teams, and high-influence professionals from targeted cyber threats"
    },
    {
      icon: Award,
      title: "Certified Ethical Hacker",
      description: "Over a decade of experience with C-suite stakeholders and public-sector organisations in sensitive environments"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Collaborating with nonprofits to develop multilingual digital safety guides and awareness resources"
    }
  ];
  
  const services = [
    "Personal cyber risk assessments",
    "Protection against AI scams and impersonation",
    "Digital safety briefings for public-facing staff",
    "Privacy consultations for devices and communications"
  ];

  // Set up animations
  useEffect(() => {
    if (sectionRef.current) {
      // Background morphing animation
      gsap.to(bgRef.current, {
        borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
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

      // Animate scroll box content
      if (scrollBoxRef.current) {
        gsap.fromTo(scrollBoxRef.current, 
          { 
            opacity: 0, 
            y: 30
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: scrollBoxRef.current,
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none none"
            }
          }
        );
      }

      // Animate list items
      const listItems = sectionRef.current.querySelectorAll('.animate-list-item');
      listItems.forEach((item, index) => {
        gsap.fromTo(item, 
          { 
            opacity: 0, 
            x: -20,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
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

      // Animate highlight cards
      const cards = sectionRef.current.querySelectorAll('.animate-card');
      cards.forEach((card, index) => {
        gsap.fromTo(card, 
          { 
            opacity: 0, 
            y: 50,
            scale: 0.9
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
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

  // Text hover animation variants
  const textHoverVariants = {
    rest: { 
      scale: 1, 
      color: '#00CFFF',
      textShadow: '0 0 5px rgba(0, 207, 255, 0.5)'
    },
    hover: { 
      scale: 1.05, 
      color: '#00CFFF',
      textShadow: '0 0 15px rgba(0, 207, 255, 0.8), 0 0 25px rgba(0, 207, 255, 0.5)'
    }
  };

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="py-20 relative min-h-screen overflow-hidden"
      style={{ backgroundColor: '#0A1117' }}
    >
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
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-glow">
              About <motion.span 
                className="text-accent"
                variants={textHoverVariants}
                initial="rest"
                whileHover="hover"
                transition={{ duration: 0.3 }}
                style={{ color: '#00CFFF' }}
              >
                Nilisha
              </motion.span>
            </h2>
            <div className="w-24 h-1 mx-auto mb-8" style={{ background: 'linear-gradient(to right, transparent, #00CFFF, transparent)' }}></div>
            
            {/* Professional credentials */}
            <div className="max-w-3xl mx-auto mb-12">
              <motion.h3 
                className="font-jetbrains text-xl md:text-2xl font-semibold mb-4"
                style={{ color: '#1a4a55ff' }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Cybersecurity Strategist | Digital Risk Advisor | Certified Ethical Hacker
              </motion.h3>
            </div>
          </motion.div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left side - Main content in scrolling box */}
            <div className="space-y-6">
              <motion.div 
                ref={scrollBoxRef}
                className="p-6 rounded-lg overflow-hidden"
                style={{
                  background: 'rgba(10, 17, 23, 0.6)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(0, 207, 255, 0.2)',
                  boxShadow: '0 8px 32px 0 rgba(0, 207, 255, 0.1)',
                  height: '500px',
                  overflowY: 'auto'
                }}
              >
                {/* Custom scrollbar styling */}
                <style>{`
                  ::-webkit-scrollbar {
                    width: 8px;
                  }
                  
                  ::-webkit-scrollbar-track {
                    background: rgba(10, 17, 23, 0.3);
                    border-radius: 4px;
                  }
                  
                  ::-webkit-scrollbar-thumb {
                    background: rgba(0, 207, 255, 0.5);
                    border-radius: 4px;
                  }
                  
                  ::-webkit-scrollbar-thumb:hover {
                    background: rgba(0, 207, 255, 0.7);
                  }
                `}</style>
                
                <div className="space-y-6 pr-2">
                  <div className="space-y-4">
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      I help individuals with <motion.span 
                        className="font-semibold"
                        variants={textHoverVariants}
                        initial="rest"
                        whileHover="hover"
                        transition={{ duration: 0.3 }}
                        style={{ color: '#00CFFF' }}
                      >
                        public visibility
                      </motion.span> manage their personal cyber risk and strengthen digital resilience.
                    </p>
                    
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      As a <motion.span 
                        className="font-semibold"
                        variants={textHoverVariants}
                        initial="rest"
                        whileHover="hover"
                        transition={{ duration: 0.3 }}
                        style={{ color: '#081620' }}
                      >
                        Cybersecurity Manager in London
                      </motion.span>, I deliver strategic risk services across financial services, healthcare, government, and professional services.
                    </p>
                    
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      My work includes engagements with leadership teams and C-suite stakeholders in <motion.span 
                        className="font-semibold"
                        variants={textHoverVariants}
                        initial="rest"
                        whileHover="hover"
                        transition={{ duration: 0.3 }}
                        style={{ color: '#081620' }}
                      >
                        sensitive, high-stakes environments
                      </motion.span>.
                    </p>
                  </div>
                  
                  {/* Services section */}
                  <div>
                    <motion.h4 
                      className="font-jetbrains text-xl font-semibold mb-4"
                      style={{ color: '#00CFFF' }}
                    >
                      Services for High-Profile Individuals
                    </motion.h4>
                    <p className="text-muted-foreground mb-4">
                      My services are designed for people whose profile makes them a target:
                    </p>
                    <ul className="space-y-3">
                      {services.map((service, index) => (
                        <motion.li 
                          key={index} 
                          className="flex items-start space-x-3 animate-list-item"
                        >
                          <Lock className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: '#00CFFF' }} />
                          <motion.span 
                            className="text-muted-foreground"
                            whileHover={{ 
                              color: '#00CFFF',
                              x: 5,
                              transition: { duration: 0.2 }
                            }}
                          >
                            {service}
                          </motion.span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Additional work */}
                  <div className="space-y-4">
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      I collaborate with nonprofits to develop <motion.span 
                        className="font-semibold"
                        variants={textHoverVariants}
                        initial="rest"
                        whileHover="hover"
                        transition={{ duration: 0.3 }}
                        style={{ color: '#00CFFF' }}
                      >
                        multilingual digital safety guides
                      </motion.span> and provide private consultations for targeted cyber threats.
                    </p>
                    
                    <p className="text-lg leading-relaxed text-muted-foreground">
                      My approach is always: <motion.span 
                        className="font-semibold"
                        variants={textHoverVariants}
                        initial="rest"
                        whileHover="hover"
                        transition={{ duration: 0.3 }}
                        style={{ color: '#081620' }}
                      >
                        tailored, quiet, and effective
                      </motion.span>.
                    </p>
                    
                    <motion.div 
                      className="rounded-lg p-6 mt-4"
                      style={{
                        background: 'rgba(0, 207, 255, 0.1)',
                        backdropFilter: 'blur(5px)',
                        WebkitBackdropFilter: 'blur(5px)',
                        border: '1px solid rgba(0, 207, 255, 0.2)'
                      }}
                      whileHover={{ 
                        scale: 1.02,
                        borderColor: 'rgba(0, 207, 255, 0.4)'
                      }}
                    >
                      <p className="text-lg italic text-center">
                        "Some call it cybersecurity. I call it being your 
                        <motion.span 
                          className="font-semibold"
                          variants={textHoverVariants}
                          initial="rest"
                          whileHover="hover"
                          transition={{ duration: 0.3 }}
                          style={{ color: '#00CFFF' }}
                        >
                          {" "}Digital Guardian Angel
                        </motion.span>."
                      </p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Right side - Highlights */}
            <div className="space-y-6">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  className="p-6 rounded-lg animate-card"
                  style={{
                    background: 'rgba(10, 17, 23, 0.6)',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(0, 207, 255, 0.2)',
                    boxShadow: '0 8px 32px 0 rgba(0, 207, 255, 0.1)'
                  }}
                  whileHover={{ 
                    y: -10,
                    borderColor: 'rgba(0, 207, 255, 0.4)',
                    boxShadow: '0 12px 40px 0 rgba(0, 207, 255, 0.2)'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-start space-x-4">
                    <motion.div 
                      className="p-3 rounded-lg flex-shrink-0"
                      style={{ background: 'rgba(0, 207, 255, 0.1)' }}
                      whileHover={{ 
                        background: 'rgba(0, 207, 255, 0.2)',
                        scale: 1.1,
                        rotate: 5
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <highlight.icon className="w-6 h-6" style={{ color: '#00CFFF' }} />
                    </motion.div>
                    <div className="flex-1">
                      <motion.h3 
                        className="font-jetbrains font-semibold text-lg mb-2"
                        style={{ color: '#00CFFF' }}
                        whileHover={{ 
                          x: 5,
                          transition: { duration: 0.2 }
                        }}
                      >
                        {highlight.title}
                      </motion.h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0, 207, 255, 0.3), transparent)' }}></div>
      
      {/* Custom styles */}
      <style>{`
        .text-glow {
          text-shadow: 0 0 10px #00CFFF, 0 0 20px #00CFFF, 0 0 30px #00CFFF;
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
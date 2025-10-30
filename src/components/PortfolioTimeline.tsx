import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, BookOpen, Globe, Users, Shield } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const PortfolioTimeline = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const timelineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  
  const milestones = [
    {
      year: "2024",
      title: "AI Security Leadership",
      description: "Leading initiatives to combat AI-powered impersonation attacks and deepfake threats for high-profile clients.",
      icon: Shield,
      category: "Innovation"
    },
    {
      year: "2023",
      title: "Global Nonprofit Initiative",
      description: "Launched multilingual cybersecurity awareness programs reaching over 50,000 community members worldwide.",
      icon: Globe,
      category: "Impact"
    },
    {
      year: "2022",
      title: "Strategic Risk Framework",
      description: "Developed comprehensive risk assessment methodology adopted by leading financial institutions.",
      icon: Award,
      category: "Framework"
    },
    {
      year: "2021",
      title: "Digital Privacy Advocacy",
      description: "Published groundbreaking research on privacy rights in the digital age, cited by policy makers.",
      icon: BookOpen,
      category: "Research"
    },
    {
      year: "2020",
      title: "Crisis Response Leadership",
      description: "Led cybersecurity response during global pandemic, ensuring secure remote work transitions.",
      icon: Users,
      category: "Leadership"
    },
    {
      year: "2019",
      title: "International Certification",
      description: "Achieved advanced certifications in ethical hacking and digital forensics from leading institutions.",
      icon: Calendar,
      category: "Education"
    }
  ];

  // Initialize smooth scrolling with Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Setup animations and scroll triggers
  useEffect(() => {
    // Timeline items animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleItems(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (timelineRef.current) {
      const items = timelineRef.current.querySelectorAll('.timeline-item');
      items.forEach((item) => observer.observe(item));
    }

    // Background morphing animation when next section comes into view
    if (sectionRef.current && bgRef.current) {
      gsap.to(bgRef.current, {
        borderRadius: "50% 20% 50% 20%",
        scale: 1.1,
        rotation: 5,
        duration: 1.5,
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
        duration: 1.5,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom center",
          end: "bottom top",
          scrub: 1,
        }
      });
    }

    // Floating animation for background elements
    if (sectionRef.current) {
      const floatingElements = sectionRef.current.querySelectorAll('.animate-float');
      floatingElements.forEach((el) => {
        gsap.to(el, {
          y: -20,
          duration: 3 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: "power1.inOut"
        });
      });
    }

    return () => {
      observer.disconnect();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Animation variants for Framer Motion
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section 
      id="portfolio" 
      ref={sectionRef}
      className="py-20 relative overflow-hidden min-h-screen"
      style={{ backgroundColor: '#0A1117' }}
    >
      {/* Background morphing element */}
      <div 
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(circle at center, rgba(0, 207, 255, 0.1) 0%, rgba(0, 207, 255, 0.05) 50%, rgba(10, 17, 23, 0) 100%)',
          transition: 'all 1.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      ></div>
      
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full blur-3xl animate-float" style={{ backgroundColor: '#00CFFF' }}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s', backgroundColor: '#00CFFF' }}></div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full border-2 border-cyan-500/20 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 rounded-full border-2 border-cyan-500/20 animate-pulse"></div>
      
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
              Portfolio <span className="text-accent" style={{ color: '#00CFFF' }}>Timeline</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Key milestones in cybersecurity innovation and global impact
            </p>
            <div className="w-24 h-1 mx-auto mt-8" style={{ background: 'linear-gradient(to right, transparent, #00CFFF, transparent)' }}></div>
          </motion.div>
          
          {/* Timeline */}
          <motion.div 
            ref={timelineRef}
            className="relative"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Center line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full" style={{ background: 'linear-gradient(to bottom, #00CFFF, #081620, #00CFFF)' }}></div>
            
            {/* Timeline items */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  data-index={index}
                  className={`timeline-item relative flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                  variants={itemVariants}
                >
                  {/* Content card */}
                  <div className={`w-5/12 ${visibleItems.includes(index) ? 'animate-slide-up' : 'opacity-0'}`}>
                    <motion.div 
                      className="group p-6 rounded-xl transition-all duration-500 hover:scale-105"
                      style={{
                        background: 'rgba(10, 17, 23, 0.6)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(0, 207, 255, 0.2)',
                        boxShadow: '0 8px 32px 0 rgba(0, 207, 255, 0.1)'
                      }}
                      whileHover={{ 
                        y: -10,
                        boxShadow: '0 12px 40px 0 rgba(0, 207, 255, 0.2)',
                        borderColor: 'rgba(0, 207, 255, 0.4)'
                      }}
                    >
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 rounded-lg" style={{ background: 'rgba(0, 207, 255, 0.1)' }}>
                          <milestone.icon className="w-5 h-5" style={{ color: '#00CFFF' }} />
                        </div>
                        <div>
                          <span className="font-orbitron text-2xl font-bold" style={{ color: '#00CFFF' }}>{milestone.year}</span>
                          <div className="text-xs font-jetbrains" style={{ color: '#081620' }}>{milestone.category}</div>
                        </div>
                      </div>
                      
                      <h3 className="font-orbitron text-lg font-bold mb-3 group-hover:text-accent transition-colors duration-300" style={{ color: '#00CFFF' }}>
                        {milestone.title}
                      </h3>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {milestone.description}
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Center node */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                    <motion.div 
                      className={`w-4 h-4 rounded-full border-4 border-background shadow-lg transition-all duration-500 ${
                        visibleItems.includes(index) ? 'scale-100 animate-glow-pulse' : 'scale-0'
                      }`}
                      style={{ backgroundColor: '#00CFFF', borderColor: '#0A1117' }}
                      animate={visibleItems.includes(index) ? { 
                        scale: [1, 1.2, 1],
                        boxShadow: [
                          '0 0 0 rgba(0, 207, 255, 0.7)',
                          '0 0 20px rgba(0, 207, 255, 0.7)',
                          '0 0 0 rgba(0, 207, 255, 0.7)'
                        ]
                      } : {}}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        repeatType: 'reverse'
                      }}
                    ></motion.div>
                  </div>
                  
                  {/* Spacer for the other side */}
                  <div className="w-5/12"></div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Bottom CTA */}
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <p className="text-lg text-muted-foreground mb-6">
              Want to see detailed case studies and project outcomes?
            </p>
            <motion.button 
              className="group font-jetbrains px-6 py-3 rounded-lg transition-all duration-300"
              style={{
                background: 'rgba(10, 17, 23, 0.6)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 207, 255, 0.3)',
                color: '#00CFFF'
              }}
              whileHover={{ 
                scale: 1.05,
                background: 'rgba(0, 207, 255, 0.2)',
                borderColor: 'rgba(0, 207, 255, 0.6)',
                boxShadow: '0 0 20px rgba(0, 207, 255, 0.3)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">View Full Portfolio</span>
              <motion.span 
                className="ml-2 inline-block"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                →
              </motion.span>
            </motion.button>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(0, 207, 255, 0.3), transparent)' }}></div>
      
      {/* Custom styles */}
      <style>{`
        .text-glow {
          text-shadow: 0 0 10px #00CFFF, 0 0 20px #00CFFF, 0 0 30px #00CFFF;
        }
        
        .animate-glow-pulse {
          animation: glow-pulse 2s infinite;
        }
        
        @keyframes glow-pulse {
          0% { box-shadow: 0 0 0 rgba(0, 207, 255, 0.7); }
          50% { box-shadow: 0 0 20px rgba(0, 207, 255, 0.7); }
          100% { box-shadow: 0 0 0 rgba(0, 207, 255, 0.7); }
        }
        
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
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
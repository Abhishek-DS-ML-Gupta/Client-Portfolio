import React, { useEffect, useRef, useState } from 'react';
import { Lock, Shield, BarChart3, Users, Eye, Zap, FileCheck, AlertTriangle } from 'lucide-react';

export const ServicesSection = () => {
  const particlesRef = useRef<HTMLDivElement>(null);
  const [particlesLoaded, setParticlesLoaded] = useState(false);
  
  useEffect(() => {
    // Dynamically load particles.js library
    const loadParticlesScript = () => {
      return new Promise<void>((resolve, reject) => {
        // Check if particlesJS is already available
        if (window.particlesJS) {
          resolve();
          return;
        }
        
        // Create script element
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/particles.js/2.0.0/particles.min.js';
        script.async = true;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load particles.js'));
        
        document.head.appendChild(script);
      });
    };
    
    // Initialize particles
    const initParticles = async () => {
      try {
        await loadParticlesScript();
        
        if (window.particlesJS && particlesRef.current) {
          window.particlesJS('particles-js', {
            particles: {
              number: {
                value: 60,
                density: {
                  enable: true,
                  value_area: 800
                }
              },
              color: {
                value: "#00CFFF"
              },
              shape: {
                type: "circle"
              },
              opacity: {
                value: 0.5,
                random: true,
                anim: {
                  enable: true,
                  speed: 1,
                  opacity_min: 0.2,
                  sync: false
                }
              },
              size: {
                value: 3,
                random: true,
                anim: {
                  enable: true,
                  speed: 2,
                  size_min: 0.1,
                  sync: false
                }
              },
              line_linked: {
                enable: true,
                distance: 150,
                color: "#00CFFF",
                opacity: 0.4,
                width: 1
              },
              move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: {
                  enable: false,
                  rotateX: 600,
                  rotateY: 1200
                }
              }
            },
            interactivity: {
              detect_on: "canvas",
              events: {
                onhover: {
                  enable: true,
                  mode: "grab"
                },
                onclick: {
                  enable: true,
                  mode: "push"
                },
                resize: true
              },
              modes: {
                grab: {
                  distance: 140,
                  line_linked: {
                    opacity: 0.7
                  }
                },
                push: {
                  particles_nb: 4
                }
              }
            },
            retina_detect: true
          });
          
          setParticlesLoaded(true);
        }
      } catch (error) {
        console.error('Error initializing particles:', error);
      }
    };

    initParticles();

    // Clean up particles when component unmounts
    return () => {
      if (window.pJSDom && window.pJSDom.length > 0) {
        try {
          window.pJSDom[0].pJS.fn.vendors.destroypJS();
          window.pJSDom = [];
        } catch (e) {
          console.error("Error cleaning up particles:", e);
        }
      }
    };
  }, []);

  const services = [
    {
      icon: Lock,
      title: "Privacy & Digital Safety Consultations",
      description: "Comprehensive assessments and personalized strategies to protect your digital footprint and personal information.",
      features: ["Personal Privacy Audits", "Digital Footprint Analysis", "Secure Communication Setup"]
    },
    {
      icon: Shield,
      title: "Cybersecurity Awareness Training",
      description: "Interactive workshops and training programs designed to build security-conscious teams and individuals.",
      features: ["Phishing Simulation", "Security Best Practices", "Incident Response Training"]
    },
    {
      icon: BarChart3,
      title: "Strategic Risk Assessments",
      description: "In-depth analysis of your digital infrastructure to identify vulnerabilities and create mitigation strategies.",
      features: ["Threat Modeling", "Risk Prioritization", "Compliance Review"]
    },
    {
      icon: Users,
      title: "Defense Against Impersonation & AI Scams",
      description: "Advanced protection strategies against deepfakes, social engineering, and AI-powered deception tactics.",
      features: ["AI Threat Detection", "Identity Verification", "Reputation Monitoring"]
    }
  ];

  return (
    <section id="services" className="py-20 relative bg-gradient-to-b from-background to-card/20 overflow-hidden" style={{ backgroundColor: '#0A1117' }}>
      {/* Particles background */}
      <div 
        ref={particlesRef}
        id="particles-js" 
        className="absolute inset-0 z-0"
        style={{ 
          height: '100%',
          backgroundColor: '#0A1117',
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%'
        }}
      >
        {/* Fallback background if particles don't load */}
        {!particlesLoaded && (
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at center, rgba(0, 207, 255, 0.1) 0%, rgba(0, 207, 255, 0.05) 50%, rgba(10, 17, 23, 0) 100%)`
          }}></div>
        )}
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-4xl md:text-5xl font-bold mb-6 text-glow">
              Security <span className="text-accent" style={{ color: '#00CFFF' }}>Services</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive cybersecurity solutions tailored for the modern digital landscape
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mt-8" style={{ background: 'linear-gradient(to right, transparent, #00CFFF, transparent)' }}></div>
          </div>
          
          {/* Services grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-xl transition-all duration-500 hover:scale-105"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  background: 'rgba(10, 17, 23, 0.6)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(0, 207, 255, 0.2)',
                  boxShadow: '0 8px 32px 0 rgba(0, 207, 255, 0.1)'
                }}
              >
                {/* Background glow effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ 
                  background: 'linear-gradient(to bottom right, rgba(0, 207, 255, 0.1), rgba(0, 207, 255, 0.05))',
                  boxShadow: '0 0 20px rgba(0, 207, 255, 0.3)'
                }}></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{ 
                    background: 'rgba(0, 207, 255, 0.1)',
                    backdropFilter: 'blur(5px)',
                    WebkitBackdropFilter: 'blur(5px)',
                    border: '1px solid rgba(0, 207, 255, 0.2)'
                  }}>
                    <service.icon className="w-8 h-8" style={{ color: '#00CFFF' }} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="font-orbitron text-xl font-bold mb-4 group-hover:text-accent transition-colors duration-300" style={{ color: '#00CFFF' }}>
                    {service.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Features list */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-3 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#00CFFF' }}></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* Hover effect indicator */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#00CFFF' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Call to action */}
          <div className="text-center mt-16">
            <p className="text-lg text-muted-foreground mb-8">
              Ready to strengthen your digital defenses?
            </p>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-4 rounded-lg font-jetbrains font-medium transition-all duration-300 hover:scale-105"
              style={{ 
                background: 'rgba(10, 17, 23, 0.6)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 207, 255, 0.3)',
                color: '#00CFFF',
                boxShadow: '0 8px 32px 0 rgba(0, 207, 255, 0.1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 207, 255, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 207, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(10, 17, 23, 0.6)';
                e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 207, 255, 0.1)';
              }}
            >
              <span className="relative z-10">Schedule a Consultation</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Custom styles */}
      <style>{`
        .text-glow {
          text-shadow: 0 0 10px #00CFFF, 0 0 20px #00CFFF, 0 0 30px #00CFFF;
        }
      `}</style>
    </section>
  );
};
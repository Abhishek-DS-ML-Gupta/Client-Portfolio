import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export const BlogSection = () => {
  const [filter, setFilter] = useState('All');
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  
  const posts = [
    {
      title: "How to Outsmart AI-Based Impersonation Attacks",
      excerpt: "As deepfake technology becomes more sophisticated, learn advanced techniques to detect and defend against AI-powered impersonation attempts targeting high-profile individuals.",
      category: "AI Security",
      tags: ["#AI Scams", "#Deepfakes", "#Identity"],
      date: "Dec 15, 2024",
      readTime: "8 min",
      featured: true
    },
    {
      title: "Digital Minimalism for High-Profile Professionals",
      excerpt: "Discover how to maintain your digital presence while minimizing your attack surface. A strategic approach to online visibility and privacy.",
      category: "Digital Privacy",
      tags: ["#DigitalPrivacy", "#Strategy", "#Privacy"],
      date: "Dec 10, 2024",
      readTime: "6 min",
      featured: false
    },
    {
      title: "5 Cyber Threats to Watch in 2025",
      excerpt: "From quantum computing risks to advanced social engineering, explore the emerging threats that will shape the cybersecurity landscape in the coming year.",
      category: "Threat Intelligence",
      tags: ["#Trends", "#Threats", "#2025"],
      date: "Dec 8, 2024",
      readTime: "10 min",
      featured: true
    },
    {
      title: "Building Zero-Trust Architecture for Remote Teams",
      excerpt: "Implement robust security frameworks that assume no implicit trust, whether inside or outside your organization's network perimeter.",
      category: "Architecture",
      tags: ["#ZeroTrust", "#RemoteWork", "#Security"],
      date: "Dec 5, 2024",
      readTime: "12 min",
      featured: false
    },
    {
      title: "The Psychology Behind Social Engineering",
      excerpt: "Understanding the human element in cybersecurity attacks and how to build psychological resilience against manipulation tactics.",
      category: "Social Engineering",
      tags: ["#Psychology", "#SocialEngineering", "#Training"],
      date: "Dec 1, 2024",
      readTime: "7 min",
      featured: false
    },
    {
      title: "Securing Your Digital Legacy",
      excerpt: "Comprehensive strategies for protecting your digital assets and ensuring secure inheritance of your online presence and accounts.",
      category: "Digital Privacy",
      tags: ["#DigitalLegacy", "#Privacy", "#Planning"],
      date: "Nov 28, 2024",
      readTime: "9 min",
      featured: false
    }
  ];
  
  const categories = ['All', 'AI Security', 'Digital Privacy', 'Threat Intelligence', 'Architecture', 'Social Engineering'];
  
  const filteredPosts = filter === 'All' ? posts : posts.filter(post => post.category === filter);

  // Set up animations
  useEffect(() => {
    if (sectionRef.current) {
      // Background morphing animation
      gsap.to(bgRef.current, {
        borderRadius: "40% 60% 60% 40% / 60% 30% 70% 40%",
        scale: 1.05,
        rotation: 2,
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

      // Animate filter buttons
      const filterButtons = sectionRef.current.querySelectorAll('.filter-button');
      gsap.fromTo(filterButtons, 
        { 
          opacity: 0, 
          y: 20,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: filterButtons[0],
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );

      // Animate blog cards
      const blogCards = sectionRef.current.querySelectorAll('.blog-card');
      blogCards.forEach((card, index) => {
        gsap.fromTo(card, 
          { 
            opacity: 0, 
            y: 50,
            rotationX: 15,
            transformPerspective: 800
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.8,
            delay: index * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none"
            }
          }
        );
      });

      // Animate view all button
      const viewAllButton = sectionRef.current.querySelector('.view-all-button');
      gsap.fromTo(viewAllButton, 
        { 
          opacity: 0, 
          y: 30,
          scale: 0.9
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: viewAllButton,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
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
      id="blog" 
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
              Insights from the <motion.span 
                className="text-accent"
                style={{ color: '#00CFFF' }}
                whileHover={{ 
                  scale: 1.05,
                  textShadow: '0 0 15px rgba(0, 207, 255, 0.8), 0 0 25px rgba(0, 207, 255, 0.5)',
                  transition: { duration: 0.3 }
                }}
              >
                Digital Frontlines
              </motion.span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic insights, threat analysis, and cybersecurity wisdom from the field
            </p>
          </motion.div>
          
          {/* Filter buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setFilter(category)}
                className={`filter-button px-4 py-2 rounded-full font-jetbrains text-sm transition-all duration-300 ${
                  filter === category
                    ? 'text-cyan-500'
                    : 'text-muted-foreground'
                }`}
                style={{
                  background: filter === category 
                    ? 'rgba(0, 207, 255, 0.2)' 
                    : 'rgba(10, 17, 23, 0.6)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: '1px solid rgba(0, 207, 255, 0.2)',
                  boxShadow: '0 4px 15px rgba(0, 207, 255, 0.1)'
                }}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: 'rgba(0, 207, 255, 0.4)',
                  boxShadow: '0 6px 20px rgba(0, 207, 255, 0.2)'
                }}
                whileTap={{ scale: 0.98 }}
                variants={buttonHoverVariants}
                initial="rest"
                whileHover="hover"
              >
                {category}
              </motion.button>
            ))}
          </div>
          
          {/* Blog grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={index}
                className={`blog-card relative rounded-xl overflow-hidden ${
                  post.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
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
                  boxShadow: '0 12px 40px 0 rgba(0, 207, 255, 0.2)',
                  scale: 1.02
                }}
                transition={{ duration: 0.5 }}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                {/* Terminal-style header */}
                <div className="bg-muted/20 border-b border-border/50 p-3 font-jetbrains text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-muted-foreground">~/cybersec/insights/</span>
                    <span className="text-accent" style={{ color: '#00CFFF' }}>{post.category.toLowerCase().replace(' ', '_')}.md</span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  {/* Category badge */}
                  <div className="inline-block px-3 py-1 rounded-full text-xs font-jetbrains mb-4" style={{ 
                    background: 'rgba(0, 207, 255, 0.1)',
                    color: '#00CFFF'
                  }}>
                    {post.category}
                  </div>
                  
                  {/* Title */}
                  <motion.h3 
                    className="font-orbitron text-lg font-bold mb-3 line-clamp-2"
                    style={{ color: '#00CFFF' }}
                    whileHover={{ 
                      x: 5,
                      transition: { duration: 0.2 }
                    }}
                  >
                    {post.title}
                  </motion.h3>
                  
                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, tagIndex) => (
                      <motion.span
                        key={tagIndex}
                        className="text-xs font-jetbrains text-secondary/80"
                        whileHover={{ 
                          color: '#00CFFF',
                          scale: 1.05,
                          transition: { duration: 0.2 }
                        }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                  
                  {/* Meta info */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <motion.div 
                      className="flex items-center space-x-1 opacity-0"
                      style={{ color: '#00CFFF' }}
                      whileHover={{ 
                        opacity: 1,
                        x: 5,
                        transition: { duration: 0.3 }
                      }}
                    >
                      <span className="font-jetbrains">Read</span>
                      <motion.div
                        whileHover={{ 
                          x: 5,
                          transition: { duration: 0.3 }
                        }}
                      >
                        <ArrowRight className="w-3 h-3" />
                      </motion.div>
                    </motion.div>
                  </div>
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none" style={{
                  background: 'linear-gradient(to bottom right, rgba(0, 207, 255, 0.05), rgba(0, 207, 255, 0.02))'
                }}></div>
                
                {/* Featured indicator */}
                {post.featured && (
                  <motion.div 
                    className="absolute top-4 right-4 w-2 h-2 rounded-full"
                    style={{ backgroundColor: '#00CFFF' }}
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.7, 1, 0.7]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatType: 'reverse'
                    }}
                  ></motion.div>
                )}
              </motion.article>
            ))}
          </div>
          
          {/* View all button */}
          <div className="text-center mt-12">
            <motion.button
              className="view-all-button px-8 py-4 rounded-lg font-jetbrains font-medium"
              style={{
                background: 'rgba(10, 17, 23, 0.6)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 207, 255, 0.3)',
                color: '#00CFFF',
                boxShadow: '0 8px 32px 0 rgba(0, 207, 255, 0.1)'
              }}
              whileHover={{ 
                scale: 1.05,
                background: 'rgba(0, 207, 255, 0.2)',
                borderColor: 'rgba(0, 207, 255, 0.6)',
                boxShadow: '0 0 20px rgba(0, 207, 255, 0.3)'
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">View All Insights</span>
              <motion.span 
                className="ml-2 inline-block"
                whileHover={{ 
                  x: 5,
                  transition: { type: 'spring', stiffness: 400, damping: 10 }
                }}
              >
                →
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>
      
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
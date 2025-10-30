import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Shield } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      
      // Update active section based on scroll position
      if (location.pathname === '/') {
        const sections = ['hero', 'about', 'services', 'portfolio', 'contact'];
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);
  
  const navItems = [
    { 
      href: '/', 
      label: 'Home', 
      section: 'hero'
    },
    { 
      href: '/#about', 
      label: 'About', 
      section: 'about'
    },
    { 
      href: '/#services', 
      label: 'Services', 
      section: 'services'
    },
    { 
      href: '/#portfolio', 
      label: 'Portfolio', 
      section: 'portfolio'
    },
    { 
      href: '/blog', 
      label: 'Blog', 
      section: null
    },
    { 
      href: '/#contact', 
      label: 'Contact', 
      section: 'contact'
    },
  ];
  
  const handleNavigation = (href: string, section: string | null) => {
    setIsOpen(false);
    
    // If it's the blog page (no section)
    if (!section) {
      navigate(href);
      return;
    }
    
    // If we're on the home page, scroll to section
    if (location.pathname === '/') {
      const element = document.querySelector(`#${section}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If we're on another page, navigate to home first, then scroll
      navigate('/');
      // Small delay to ensure page loads before scrolling
      setTimeout(() => {
        const element = document.querySelector(`#${section}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };
  
  // Handle direct hash navigation (when someone types URL with hash)
  useEffect(() => {
    if (location.hash && location.pathname === '/') {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);
  
  // Animation variants
  const navVariants = {
    hidden: { 
      opacity: 0, 
      y: -20 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };
  
  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: -10 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 24 
      }
    }
  };
  
  return (
    <motion.nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'py-3 backdrop-blur-xl' 
          : 'py-6'
      }`}
      style={{
        backgroundColor: scrolled 
          ? 'rgba(10, 17, 23, 0.8)' 
          : 'transparent',
        borderBottom: scrolled 
          ? '1px solid rgba(0, 207, 255, 0.2)' 
          : 'none',
        boxShadow: scrolled 
          ? '0 10px 30px rgba(0, 207, 255, 0.1)' 
          : 'none'
      }}
      initial="hidden"
      animate="visible"
      variants={navVariants}
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between">
          {/* Logo without box background */}
          <motion.div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Shield className="w-6 h-6" style={{ color: '#00CFFF' }} />
            <motion.span 
              className="font-bold text-xl tracking-tight"
              style={{ color: '#00CFFF' }}
              whileHover={{ 
                scale: 1.05,
                textShadow: '0 0 10px rgba(0, 207, 255, 0.7)'
              }}
            >
              NW
            </motion.span>
          </motion.div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative">
                <motion.button
                  onClick={() => handleNavigation(item.href, item.section)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    activeSection === item.section || (location.pathname === item.href && !item.section)
                      ? 'text-cyan-500' 
                      : 'text-gray-300 hover:text-cyan-400'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onMouseEnter={() => setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                  variants={itemVariants}
                >
                  <span>{item.label}</span>
                  
                  {/* Active indicator */}
                  {(activeSection === item.section || (location.pathname === item.href && !item.section)) && (
                    <motion.div 
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-500"
                      layoutId="activeIndicator"
                      transition={{ 
                        type: 'spring', 
                        stiffness: 300, 
                        damping: 30 
                      }}
                    />
                  )}
                  
                  {/* Hover effect */}
                  {hoveredItem === item.label && (
                    <motion.div 
                      className="absolute inset-0 rounded-lg bg-cyan-500/10 -z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </motion.button>
              </div>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-500/10 text-cyan-500"
            whileHover={{ 
              scale: 1.05,
              backgroundColor: 'rgba(0, 207, 255, 0.2)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative w-6 h-6">
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.button>
        </div>
        
        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="pt-4 pb-6 space-y-2 border-t border-cyan-500/20">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <motion.button
                      onClick={() => handleNavigation(item.href, item.section)}
                      className={`w-full px-4 py-3 text-sm font-medium rounded-lg transition-all duration-300 ${
                        activeSection === item.section || (location.pathname === item.href && !item.section)
                          ? 'text-cyan-500 bg-cyan-500/10' 
                          : 'text-gray-300 hover:text-cyan-400'
                      }`}
                      whileHover={{ 
                        x: 5,
                        backgroundColor: 'rgba(0, 207, 255, 0.1)'
                      }}
                    >
                      <span>{item.label}</span>
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
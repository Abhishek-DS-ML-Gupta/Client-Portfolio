import React, { useEffect, useState } from 'react';
import { CustomCursor } from '@/components/CustomCursor';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ServicesSection } from '@/components/ServiceSection';
import { PortfolioTimeline } from '@/components/PortfolioTimeline';
import { BlogSection } from '@/components/BlogSection';
import { ContactSection } from '@/components/ContactSection';
import { Navigation } from '@/components/Navigation';
import Preloader from '@/components/PreLoader';

const Index = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    const preloadResources = async () => {
      try {
        // Wait for fonts to load
        await document.fonts.ready;
        
        // Simulate loading other resources
        await new Promise(resolve => setTimeout(resolve, 2500));
        
        setIsLoaded(true);
      } catch (error) {
        console.error('Error loading resources:', error);
        setIsLoaded(true); // Continue even if there's an error
      }
    };
    
    preloadResources();
  }, []);

  const handlePreloaderComplete = () => {
    setContentVisible(true);
    
    // Hide preloader after content transition starts
    setTimeout(() => {
      setShowPreloader(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative">
      {/* Always show preloader initially, then conditionally hide it */}
      {showPreloader && (
        <Preloader 
          onComplete={handlePreloaderComplete} 
          isLoaded={isLoaded} // Pass isLoaded state to preloader
        />
      )}
      
      {/* Show content only when preloader is complete */}
      {contentVisible && (
        <>
          <CustomCursor />
          <Navigation />
          
          <div className={`transition-all duration-1000 ease-out ${contentVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`transform transition-all duration-1200 ease-out ${isLoaded && contentVisible ? 'translate-y-0' : 'translate-y-8'}`}>
              <HeroSection />
              <AboutSection />
              <ServicesSection />
              <PortfolioTimeline />
              <BlogSection />
              <ContactSection />
            </div>
          </div>
          
          {/* Signature Footer */}
          <footer className="sticky bottom-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></footer>
        </>
      )}
    </div>
  );
};

export default Index;
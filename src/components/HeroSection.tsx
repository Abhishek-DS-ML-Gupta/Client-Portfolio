import React, { useState, useEffect } from 'react';
import { MapPin, Globe, Shield, Lock } from 'lucide-react';
export const HeroSection = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Your Digital Guardian Angel';
  const [showCursor, setShowCursor] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // State for trending text animation
  const [trendingTextIndex, setTrendingTextIndex] = useState(0);
  const [trendingTextVisible, setTrendingTextVisible] = useState(true);
  const trendingTexts = [
    "Security First",
    "Digital Protection",
    "Risk Management",
    "Cyber Defense"
  ];
  useEffect(() => {
    // Typing effect for main text
    let i = 0;
    const typing = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typing);
      }
    }, 100);
    
    // Cursor blink effect
    const cursorBlink = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    
    // Trending text rotation effect
    const trendingInterval = setInterval(() => {
      setTrendingTextVisible(false);
      setTimeout(() => {
        setTrendingTextIndex((prevIndex) => (prevIndex + 1) % trendingTexts.length);
        setTrendingTextVisible(true);
      }, 300);
    }, 3000);
    
    // Mouse position tracking for 3D grid effect
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      clearInterval(typing);
      clearInterval(cursorBlink);
      clearInterval(trendingInterval);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [fullText, trendingTexts.length]);
  // Calculate 3D transform based on mouse position
  const calculateTransform = () => {
    const x = (mousePosition.x / window.innerWidth - 0.5) * 20;
    const y = (mousePosition.y / window.innerHeight - 0.5) * 20;
    return { x, y };
  };
  const { x, y } = calculateTransform();
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: '#0A1117' }}>
      {/* Enhanced 3D grid pattern background with radial gradient overlay */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 3D Grid pattern with mouse tracking */}
        <div 
          className="absolute inset-0 bg-grid-pattern bg-[length:80px_80px] opacity-20"
          style={{
            transform: `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`,
            transition: 'transform 0.1s ease-out'
          }}
        ></div>
        
        {/* Radial gradient overlay for center-focused visibility */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, rgba(10, 17, 23, 0) 0%, rgba(10, 17, 23, 0.8) 60%, rgba(10, 17, 23, 1) 100%)',
            pointerEvents: 'none'
          }}
        ></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Professional badge */}
          <div className="inline-flex items-center space-x-2 bg-card/50 backdrop-blur-sm border border-cyan-500/20 rounded-full px-3 py-1.5 mb-6 transition-all duration-300 hover:border-cyan-500/40">
            <Shield className="w-3.5 h-3.5" style={{ color: '#00CFFF' }} />
            <span className="text-xs font-medium text-muted-foreground">Certified Cybersecurity Professional</span>
          </div>
          
          {/* Main heading - kept large */}
          <div className="space-y-4 mb-8">
            <h1 className="text-5xl md:text-7xl font-bold">
              <span style={{ color: '#00CFFF' }}>
                Nilisha Wandile
              </span>
            </h1>
            
            <div className="text-lg md:text-xl text-muted-foreground">
              <span className="font-medium" style={{ color: '#00CFFF' }}>Cybersecurity Strategist</span> & <span className="font-medium" style={{ color: '#00CFFF' }}>Digital Risk Advisor</span>
            </div>
            
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5" style={{ color: '#00CFFF' }} />
                <span>London</span>
              </div>
              <span className="text-muted-foreground">|</span>
              <div className="flex items-center space-x-1">
                <Globe className="w-3.5 h-3.5" style={{ color: '#00CFFF' }} />
                <span>Global</span>
              </div>
            </div>
          </div>
          
          {/* Tagline - reduced size */}
          <div className="mb-10">
            <p className="text-xl md:text-2xl font-light leading-relaxed">
              "Helping You Stay <span className="font-medium" style={{ color: '#00CFFF' }}>Visible</span>. 
              <span className="font-medium" style={{ color: '#00CFFF' }}> Credible</span>. 
              <span className="font-medium" style={{ color: '#00CFFF' }}> Guarded</span>."
            </p>
            
            <div className="h-10 flex items-center justify-center mt-2">
              <span className="text-lg md:text-xl font-medium" style={{ color: '#00CFFF' }}>
                {typedText}
                {showCursor && <span style={{ color: '#00CFFF' }}>|</span>}
              </span>
            </div>
          </div>
          
          {/* Trending text animation - reduced size */}
          <div className="mb-8 h-6 flex items-center justify-center">
            <span 
              className={`text-base font-medium transition-opacity duration-300 ${trendingTextVisible ? 'opacity-100' : 'opacity-0'}`}
              style={{ color: '#00CFFF' }}
            >
              {trendingTexts[trendingTextIndex]}
            </span>
          </div>
          
          {/* CTA Button - reduced size */}
          <div className="mb-14">
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn"
            >
              <span className="flex items-center space-x-2">
                <Lock className="w-3.5 h-3.5" />
                <span>Secure Your Digital Future</span>
              </span>
            </button>
          </div>
          
          {/* Stats - reduced size */}
          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: '#00CFFF' }}>10+</div>
              <div className="text-xs text-muted-foreground">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: '#00CFFF' }}>500+</div>
              <div className="text-xs text-muted-foreground">Clients Protected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: '#00CFFF' }}>24/7</div>
              <div className="text-xs text-muted-foreground">Security Monitoring</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator - reduced size */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 rounded-full flex justify-center" style={{ border: '2px solid #00CFFF' }}>
          <div className="w-1 h-2 rounded-full mt-2 animate-pulse" style={{ backgroundColor: '#00CFFF' }}></div>
        </div>
      </div>
      
      {/* Custom styles */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0) translateX(-50%); }
          50% { transform: translateY(-10px) translateX(-50%); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-bounce {
          animation: bounce 2s infinite;
        }
        
        .animate-pulse {
          animation: pulse 4s infinite;
        }
        
        .bg-grid-pattern {
          background-image: linear-gradient(to right, #00CFFF 1px, transparent 1px),
                            linear-gradient(to bottom, #00CFFF 1px, transparent 1px);
        }
        
        .btn {
          display: inline-block;
          padding: 14px 30px;
          margin-top: 20px;
          border: 2px solid #00CFFF;
          color: #00CFFF;
          text-decoration: none;
          border-radius: 8px;
          font-weight: bold;
          transition: 0.3s;
          box-shadow: 0 0 15px rgba(0, 207, 255, 0.5);
        }
        
        .btn:hover {
          background: #00CFFF;
          color: #0A1117;
        }
      `}</style>
    </section>
  );
};
import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState<Array<{ x: number; y: number; id: number }>>([]);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default');
  const trailId = useRef(0);
  
  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Add trail point
      setTrails(prev => {
        const newTrail = { x: e.clientX, y: e.clientY, id: trailId.current++ };
        return [newTrail, ...prev.slice(0, 15)]; // Increased trail length
      });
    };
    
    const handleMouseDown = () => {
      setIsClicking(true);
      setTimeout(() => setIsClicking(false), 200);
    };
    
    const handleMouseUp = () => {
      setIsClicking(false);
    };
    
    const handleMouseEnter = () => {
      document.body.style.cursor = 'none';
    };
    
    const handleMouseLeave = () => {
      document.body.style.cursor = 'auto';
    };
    
    // Detect hoverable elements
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Check if hovering over interactive elements
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.closest('.hoverable') ||
        target.classList.contains('hoverable')
      ) {
        setIsHovering(true);
        
        // Set cursor variant based on element type
        if (target.tagName === 'A' || target.closest('a')) {
          setCursorVariant('link');
        } else if (target.tagName === 'BUTTON' || target.closest('button')) {
          setCursorVariant('button');
        } else {
          setCursorVariant('hover');
        }
      } else {
        setIsHovering(false);
        setCursorVariant('default');
      }
    };
    
    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleElementHover);
    
    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleElementHover);
    };
  }, []);
  
  // Cursor variants
  const variants = {
    default: {
      x: position.x - 15,
      y: position.y - 15,
      scale: 1,
      backgroundColor: '#00CFFF',
      mixBlendMode: 'difference'
    },
    hover: {
      x: position.x - 20,
      y: position.y - 20,
      scale: 1.5,
      backgroundColor: '#00CFFF',
      mixBlendMode: 'difference'
    },
    link: {
      x: position.x - 15,
      y: position.y - 15,
      scale: 1.2,
      backgroundColor: '#00CFFF',
      mixBlendMode: 'difference'
    },
    button: {
      x: position.x - 15,
      y: position.y - 15,
      scale: 0.8,
      backgroundColor: '#00CFFF',
      mixBlendMode: 'difference'
    },
    click: {
      x: position.x - 15,
      y: position.y - 15,
      scale: 0.7,
      backgroundColor: '#00CFFF',
      mixBlendMode: 'difference'
    }
  };
  
  return (
    <>
      {/* Cursor trails with enhanced effects */}
      <AnimatePresence>
        {trails.map((trail, index) => (
          <motion.div
            key={trail.id}
            className="fixed pointer-events-none z-50 rounded-full"
            style={{
              left: trail.x,
              top: trail.y,
              zIndex: 50 - index,
            }}
            initial={{ 
              scale: 0,
              opacity: 0.8
            }}
            animate={{ 
              scale: Math.max(0.2, 1 - index * 0.06),
              opacity: Math.max(0, 0.8 - index * 0.05)
            }}
            exit={{ 
              scale: 0,
              opacity: 0
            }}
            transition={{ 
              duration: 0.3,
              ease: "easeOut"
            }}
          >
            <div 
              className="rounded-full"
              style={{
                width: `${Math.max(4, 12 - index * 0.7)}px`,
                height: `${Math.max(4, 12 - index * 0.7)}px`,
                backgroundColor: '#00CFFF',
                boxShadow: `0 0 ${Math.max(2, 8 - index * 0.5)}px rgba(0, 207, 255, 0.5)`
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
      
      {/* Main cursor with enhanced effects */}
      <motion.div
        className="fixed pointer-events-none z-50 rounded-full"
        variants={variants}
        animate={isClicking ? 'click' : cursorVariant}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 300,
          mass: 0.5
        }}
      >
        <div 
          className="rounded-full"
          style={{
            width: isClicking ? '20px' : '30px',
            height: isClicking ? '20px' : '30px',
            backgroundColor: '#00CFFF',
            boxShadow: '0 0 15px rgba(0, 207, 255, 0.7)'
          }}
        />
        
        {/* Inner dot for more visual interest */}
        <div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: isClicking ? '6px' : '8px',
            height: isClicking ? '6px' : '8px',
            backgroundColor: '#0A1117',
            transition: 'all 0.2s ease'
          }}
        />
      </motion.div>
      
      {/* Outer ring for hover effect */}
      <AnimatePresence>
        {isHovering && (
          <motion.div
            className="fixed pointer-events-none z-40 rounded-full"
            style={{
              left: position.x - 25,
              top: position.y - 25,
            }}
            initial={{ 
              scale: 0,
              opacity: 0
            }}
            animate={{ 
              scale: 1,
              opacity: 0.5
            }}
            exit={{ 
              scale: 0,
              opacity: 0
            }}
            transition={{ 
              duration: 0.3,
              ease: "easeOut"
            }}
          >
            <div 
              className="rounded-full border-2"
              style={{
                width: '50px',
                height: '50px',
                borderColor: '#00CFFF',
                boxShadow: '0 0 10px rgba(0, 207, 255, 0.5)'
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Click effect */}
      <AnimatePresence>
        {isClicking && (
          <motion.div
            className="fixed pointer-events-none z-30 rounded-full"
            style={{
              left: position.x - 30,
              top: position.y - 30,
            }}
            initial={{ 
              scale: 0,
              opacity: 0.8
            }}
            animate={{ 
              scale: 2,
              opacity: 0
            }}
            exit={{ 
              scale: 0,
              opacity: 0
            }}
            transition={{ 
              duration: 0.6,
              ease: "easeOut"
            }}
          >
            <div 
              className="rounded-full"
              style={{
                width: '60px',
                height: '60px',
                border: '2px solid #00CFFF',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
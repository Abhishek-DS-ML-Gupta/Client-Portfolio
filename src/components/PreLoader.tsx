import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import styled, { keyframes } from 'styled-components';

const PreloaderContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #0A1117;
  z-index: 9999;
`;

const spinAnimation = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const pulseAnimation = keyframes`
  0% { opacity: 0.7; }
  50% { opacity: 1; }
  100% { opacity: 0.7; }
`;

interface FanProps {
  size: number;
  position: 'top' | 'bottom' | 'left' | 'right';
  opacity: number;
  duration: number;
  translateX?: string | number;
  translateY?: string | number;
}

const Fan = styled.div<FanProps>`
  position: absolute;
  width: ${props => props.size}px;
  height: ${props => props.size}px;
  z-index: 2;
  opacity: ${props => props.opacity};
  transition: opacity 1.5s ease-in-out, transform 1.5s ease-in-out;
  
  ${props => {
    let positionStyles = '';
    if (props.position === 'top') {
      positionStyles = `top: 50px; left: 50%; transform: translateX(-50%) translateY(${props.translateY || 0});`;
    } else if (props.position === 'bottom') {
      positionStyles = `bottom: 50px; left: 50%; transform: translateX(-50%) translateY(${props.translateY || 0});`;
    } else if (props.position === 'left') {
      positionStyles = `left: 50px; top: 50%; transform: translateY(-50%) translateX(${props.translateX || 0});`;
    } else if (props.position === 'right') {
      positionStyles = `right: 50px; top: 50%; transform: translateY(-50%) translateX(${props.translateX || 0});`;
    }
    
    return positionStyles;
  }}
`;

const FanSVG = styled.svg<{ size: number; duration: number }>`
  width: ${props => props.size}px;
  height: ${props => props.size}px;
  filter: drop-shadow(0 0 10px rgba(0, 207, 255, 0.7)) drop-shadow(0 0 15px rgba(0, 207, 255, 0.5));
`;

const DoorContainer = styled.div<{ fullPage: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transition: all 1.5s ease-in-out;
  z-index: 3;
  
  ${props => props.fullPage ? `
    width: 100vw;
    height: 100vh;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  ` : `
    width: 60vw;
    height: 60vh;
  `}
`;

const VaultDoor = styled.svg<{ isOpen: boolean }>`
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform 3.5s cubic-bezier(0.77, 0, 0.175, 1);
  transform-style: preserve-3d;
`;

const DoorHalf = styled.path<{ isOpen: boolean; isLeft?: boolean }>`
  fill: #0A1117;
  stroke: #00CFFF;
  stroke-width: 3;
  filter: drop-shadow(0 0 5px rgba(0, 207, 255, 0.5)) drop-shadow(0 0 10px rgba(0, 207, 255, 0.3));
  transition: transform 3.5s cubic-bezier(0.77, 0, 0.175, 1);
  transform-origin: ${props => props.isLeft ? 'right center' : 'left center'};
  
  ${props => props.isOpen && `
    transform: ${props.isLeft ? 'translateX(-100%) rotateY(-70deg)' : 'translateX(100%) rotateY(70deg)'};
  `}
`;

const CircuitImage = styled.div<{ show: boolean; zoomLevel: number; fullPage: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: ${props => props.fullPage ? '100vw' : '60vw'};
  height: ${props => props.fullPage ? '100vh' : '60vh'};
  opacity: ${props => props.show ? 1 : 0};
  transition: opacity 0.8s ease-in-out, width 1.5s ease-in-out, height 1.5s ease-in-out;
  z-index: 5;
  pointer-events: none;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url('/circuit.png');
    background-size: ${props => props.show ? `${100 * props.zoomLevel}%` : '100%'};
    background-position: center;
    opacity: 0.9;
    transition: background-size 1.5s ease-in-out;
  }
  
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      to right,
      rgba(10, 17, 23, 1) 0%,           
      rgba(10, 17, 23, 1) 2.6%,         
      rgba(10, 17, 23, 0) 2.6%,         
      rgba(10, 17, 23, 0) 40.79%,       
      rgba(10, 17, 23, 1) 40.79%,       
      rgba(10, 17, 23, 1) 55.21%,       
      rgba(10, 17, 23, 0) 55.21%,       
      rgba(10, 17, 23, 0) 100%         
    );
    pointer-events: none;
  }
`;

const CircuitLine = styled.div<{ show: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: ${props => props.show ? 1 : 0};
  transition: opacity 0.8s ease-in-out;
  z-index: 6;
  pointer-events: none;
`;

const DoorFrame = styled.div<{ show: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: ${props => props.show ? 1 : 0};
  transition: opacity 0.8s ease-in-out;
  z-index: 7;
  pointer-events: none;
`;

const GlowEffect = styled.div<{ intensity: number }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    ellipse at center, 
    rgba(0, 207, 255, ${props => props.intensity * 0.05}) 0%, 
    rgba(10, 17, 23, 0.8) 60%, 
    rgba(10, 17, 23, 1) 100%
  );
  z-index: 4;
  pointer-events: none;
  animation: ${pulseAnimation} 2s infinite;
`;

const SciFiLock = ({ visible }: { visible: boolean }) => {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const lockGroupRef = useRef(null);
  const particlesRef = useRef([]);
  const animationFrameIdRef = useRef(null);
  const numberCountdownRef = useRef(null);
  const numberCountdownActiveRef = useRef(true);

  useEffect(() => {
    if (!mountRef.current) return;

    // Initialize Three.js scene
    const initScene = () => {
      // Scene setup
      sceneRef.current = new THREE.Scene();
      cameraRef.current = new THREE.PerspectiveCamera(60, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
      rendererRef.current = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: true
      });
      rendererRef.current.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
      rendererRef.current.setClearColor(0x000000, 0);
      mountRef.current.appendChild(rendererRef.current.domElement);

      // Position camera
      cameraRef.current.position.set(0, 0, 8);
      cameraRef.current.lookAt(0, 0, 0);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0x223344, 0.4);
      sceneRef.current.add(ambientLight);

      const mainLight = new THREE.PointLight(0x00cfff, 1.2, 50); // Changed to #00cfff
      mainLight.position.set(0, 0, 15);
      sceneRef.current.add(mainLight);

      const accentLight1 = new THREE.PointLight(0x00cfff, 0.6, 30); // Changed to #00cfff
      accentLight1.position.set(10, 5, 5);
      sceneRef.current.add(accentLight1);

      const accentLight2 = new THREE.PointLight(0x00cfff, 0.4, 25); // Changed to #00cfff
      accentLight2.position.set(-8, -3, 8);
      sceneRef.current.add(accentLight2);

      // Create lock structure
      createLockStructure();
      
      // Create particles
      createParticleSystem();
      
      // Start animation
      animate();
      
      // Start number countdown
      startNumberCountdown();
    };

    // Create lock structure
    const createLockStructure = () => {
      lockGroupRef.current = new THREE.Group();
      sceneRef.current.add(lockGroupRef.current);

      // Materials
      const metalMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x445566,
        shininess: 120,
        specular: 0x00cfff, // Changed to #00cfff
        reflectivity: 0.3
      });

      const activeMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x00cfff, // Changed to #00cfff
        emissive: 0x004466, // Adjusted to match #00cfff theme
        transparent: true,
        opacity: 0.9,
        shininess: 100
      });

      // Outer ring
      const outerRing = new THREE.Group();
      const outerTorusGeometry = new THREE.TorusGeometry(3, 0.3, 16, 64);
      const outerTorus = new THREE.Mesh(outerTorusGeometry, metalMaterial);
      outerRing.add(outerTorus);

      // 8 outer segments
      for (let i = 0; i < 8; i++) {
        const segmentGroup = new THREE.Group();
        const segmentGeometry = new THREE.BoxGeometry(0.8, 1.2, 0.4);
        const segmentMesh = new THREE.Mesh(segmentGeometry, activeMaterial.clone());
        
        const angle = (i * Math.PI * 2) / 8;
        segmentGroup.position.x = Math.cos(angle) * 3.5;
        segmentGroup.position.y = Math.sin(angle) * 3.5;
        segmentGroup.rotation.z = angle + Math.PI / 2;
        
        segmentGroup.add(segmentMesh);
        outerRing.add(segmentGroup);
      }
      lockGroupRef.current.add(outerRing);

      // Middle ring
      const middleRing = new THREE.Group();
      const middleGeometry = new THREE.TorusGeometry(2.2, 0.2, 12, 48);
      const middleMesh = new THREE.Mesh(middleGeometry, metalMaterial);
      middleRing.add(middleMesh);
      lockGroupRef.current.add(middleRing);

      // Inner ring
      const innerRing = new THREE.Group();
      for (let i = 0; i < 12; i++) {
        const innerSegmentGeometry = new THREE.CylinderGeometry(0.1, 0.1, 0.8, 8);
        const innerSegmentMesh = new THREE.Mesh(innerSegmentGeometry, activeMaterial.clone());
        
        const angle = (i * Math.PI * 2) / 12;
        innerSegmentMesh.position.x = Math.cos(angle) * 1.6;
        innerSegmentMesh.position.y = Math.sin(angle) * 1.6;
        innerSegmentMesh.rotation.z = angle + Math.PI / 2;
        
        innerRing.add(innerSegmentMesh);
      }
      lockGroupRef.current.add(innerRing);

      // Central core
      const centralCore = new THREE.Group();
      const coreFrameGeometry = new THREE.TorusGeometry(0.9, 0.2, 12, 32);
      const coreFrame = new THREE.Mesh(coreFrameGeometry, metalMaterial);
      centralCore.add(coreFrame);

      // Screen housing
      const housingGeometry = new THREE.CylinderGeometry(0.7, 0.7, 0.15, 32);
      const housing = new THREE.Mesh(housingGeometry, metalMaterial);
      housing.rotation.x = Math.PI / 2;
      housing.position.z = 0.1;
      centralCore.add(housing);

      // Screen display
      const screenGeometry = new THREE.CircleGeometry(0.6, 32);
      const screenMaterial = new THREE.MeshPhongMaterial({
        color: 0x001133,
        emissive: 0x004466, // Adjusted to match #00cfff theme
        transparent: true,
        opacity: 0.95
      });
      const screenMesh = new THREE.Mesh(screenGeometry, screenMaterial);
      screenMesh.position.z = 0.15;
      centralCore.add(screenMesh);

      // Screen border
      const borderGeometry = new THREE.RingGeometry(0.6, 0.7, 32);
      const borderMaterial = new THREE.MeshPhongMaterial({
        color: 0x334455,
        emissive: 0x002244
      });
      const border = new THREE.Mesh(borderGeometry, borderMaterial);
      border.position.z = 0.12;
      centralCore.add(border);

      lockGroupRef.current.add(centralCore);
    };

    // Create particle system
    const createParticleSystem = () => {
      const particleGeometry = new THREE.SphereGeometry(0.02, 6, 6);
      const particleMaterial = new THREE.MeshBasicMaterial({ 
        color: 0x00cfff, // Changed to #00cfff
        transparent: true,
        opacity: 0.8
      });
      
      particlesRef.current = [];
      for (let i = 0; i < 30; i++) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial.clone());
        particle.position.set(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 5
        );
        particle.velocity = new THREE.Vector3(
          (Math.random() - 0.5) * 0.03,
          (Math.random() - 0.5) * 0.03,
          (Math.random() - 0.5) * 0.03
        );
        particle.life = Math.random();
        particlesRef.current.push(particle);
        sceneRef.current.add(particle);
      }
    };

    // Start number countdown
    const startNumberCountdown = () => {
      if (!numberCountdownActiveRef.current) return;
      
      numberCountdownRef.current = 1;
      
      const countInterval = setInterval(() => {
        numberCountdownRef.current++;
        
        if (numberCountdownRef.current >= 3) {
          clearInterval(countInterval);
          setTimeout(() => {
            // Restart the countdown after a delay
            if (numberCountdownActiveRef.current) {
              startNumberCountdown();
            }
          }, 2000);
        }
      }, 1500);
    };

    // Animation loop
    const animate = () => {
      animationFrameIdRef.current = requestAnimationFrame(animate);
      
      if (lockGroupRef.current) {
        lockGroupRef.current.rotation.z += 0.005;
      }
      
      // Update particles
      particlesRef.current.forEach(particle => {
        particle.position.add(particle.velocity);
        particle.life -= 0.008;
        particle.material.opacity = Math.max(0, particle.life * 0.8);
        
        if (particle.life <= 0) {
          particle.position.set(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 5
          );
          particle.life = 1;
        }
      });
      
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };

    // Handle window resize
    const handleResize = () => {
      if (mountRef.current && cameraRef.current && rendererRef.current) {
        cameraRef.current.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    initScene();

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      numberCountdownActiveRef.current = false;
      if (mountRef.current && rendererRef.current?.domElement) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, []);

  // Update visibility when the visible prop changes
  useEffect(() => {
    if (mountRef.current) {
      mountRef.current.style.opacity = visible ? '1' : '0';
      mountRef.current.style.transition = 'opacity 1s ease-in-out';
    }
  }, [visible]);

  return <div ref={mountRef} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '200px', height: '200px' }} />;
};

const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [fullPage, setFullPage] = useState(false);
  const [fanOpacity, setFanOpacity] = useState(1);
  const [showCircuit, setShowCircuit] = useState(true);
  const [glowIntensity, setGlowIntensity] = useState(0.5);
  const [circuitZoom, setCircuitZoom] = useState(1);
  const [lockerVisible, setLockerVisible] = useState(true);
  
  // Fan movement states
  const [topFanTranslateY, setTopFanTranslateY] = useState<string | number>(0);
  const [bottomFanTranslateY, setBottomFanTranslateY] = useState<string | number>(0);
  const [leftFanTranslateX, setLeftFanTranslateX] = useState<string | number>(0);
  const [rightFanTranslateX, setRightFanTranslateX] = useState<string | number>(0);
  
  useEffect(() => {
    // First, move the fans out
    const fanMoveTimer = setTimeout(() => {
      setTopFanTranslateY('-150px');
      setBottomFanTranslateY('150px');
      setLeftFanTranslateX('-150px');
      setRightFanTranslateX('150px');
    }, 2000);
    
    // Then start the door expansion after fans have moved out
    const fanTimer = setTimeout(() => {
      setFullPage(true);
      setShowCircuit(true);
      setGlowIntensity(1);
      setCircuitZoom(1.67);
      setFanOpacity(0); // Fade out fans while door expands
    }, 2500);
    
    // After door expansion, open the door directly
    const openDoorTimer = setTimeout(() => {
      setIsOpen(true);
      setShowCircuit(false);
      setGlowIntensity(0.3);
      // Make locker disappear when door opens
      setLockerVisible(false);
    }, 4000);
    
    // Complete the preloader
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 7500);
    
    return () => {
      clearTimeout(fanMoveTimer);
      clearTimeout(fanTimer);
      clearTimeout(openDoorTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);
  
  return (
    <PreloaderContainer>
      <GlowEffect intensity={glowIntensity} />
      
      {/* SVG Container for Fans */}
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 1920 1080" 
        style={{ position: 'absolute', top: 0, left: 0, zIndex: 2 }}
      >
        <defs>
          <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00cfff" />
            <stop offset="100%" stopColor="#0080ff" />
          </linearGradient>
          <filter id="extremeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="ultraGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
          <filter id="deepShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="1.5" floodColor="#00cfff" floodOpacity="0.6"/>
          </filter>
        </defs>
        
        {/* Left Top Fan with reduced glow */}
        <g transform={`translate(960, ${50 + (typeof topFanTranslateY === 'number' ? topFanTranslateY : 0)}) scale(1.5)`} filter="url(#extremeGlow)" style={{ transition: 'transform 1.5s ease-in-out, opacity 1.5s ease-in-out', opacity: fanOpacity }}>
          <circle cx="0" cy="0" r="50" fill="none" stroke="url(#blueGradient)" stroke-width="3.5" opacity="0.9" filter="url(#deepShadow)"/>
          <g fill="#00cfff" filter="url(#ultraGlow)">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite"/>
            <path d="M0,0 A50,50 0 0,1 35.36,-35.36 L17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 35.36,35.36 L17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,35.36 L-17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,-35.36 L-17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 50,0 L25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,50 L0,25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -50,0 L-25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,-50 L0,-25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <circle cx="0" cy="0" r="10" fill="url(#blueGradient)" opacity="1" filter="url(#extremeGlow)"/>
          </g>
        </g>
        
        {/* Left Bottom Fan with reduced glow */}
        <g transform={`translate(960, ${1030 + (typeof bottomFanTranslateY === 'number' ? bottomFanTranslateY : 0)}) scale(1.5)`} filter="url(#extremeGlow)" style={{ transition: 'transform 1.5s ease-in-out, opacity 1.5s ease-in-out', opacity: fanOpacity }}>
          <circle cx="0" cy="0" r="50" fill="none" stroke="url(#blueGradient)" stroke-width="3.5" opacity="0.9" filter="url(#deepShadow)"/>
          <g fill="#00cfff" filter="url(#ultraGlow)">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="3s" repeatCount="indefinite"/>
            <path d="M0,0 A50,50 0 0,1 35.36,-35.36 L17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 35.36,35.36 L17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,35.36 L-17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,-35.36 L-17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 50,0 L25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,50 L0,25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -50,0 L-25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,-50 L0,-25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <circle cx="0" cy="0" r="10" fill="url(#blueGradient)" opacity="1" filter="url(#extremeGlow)"/>
          </g>
        </g>
        
        {/* Right Top Fan with reduced glow */}
        <g transform={`translate(${50 + (typeof leftFanTranslateX === 'number' ? leftFanTranslateX : 0)}, 540) scale(1.5)`} filter="url(#extremeGlow)" style={{ transition: 'transform 1.5s ease-in-out, opacity 1.5s ease-in-out', opacity: fanOpacity }}>
          <circle cx="0" cy="0" r="50" fill="none" stroke="url(#blueGradient)" stroke-width="3.5" opacity="0.9" filter="url(#deepShadow)"/>
          <g fill="#00cfff" filter="url(#ultraGlow)">
            <animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="3s" repeatCount="indefinite"/>
            <path d="M0,0 A50,50 0 0,1 35.36,-35.36 L17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 35.36,35.36 L17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,35.36 L-17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,-35.36 L-17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 50,0 L25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,50 L0,25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -50,0 L-25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,-50 L0,-25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <circle cx="0" cy="0" r="10" fill="url(#blueGradient)" opacity="1" filter="url(#extremeGlow)"/>
          </g>
        </g>
        
        {/* Right Bottom Fan with reduced glow */}
        <g transform={`translate(${1870 + (typeof rightFanTranslateX === 'number' ? rightFanTranslateX : 0)}, 540) scale(1.5)`} filter="url(#extremeGlow)" style={{ transition: 'transform 1.5s ease-in-out, opacity 1.5s ease-in-out', opacity: fanOpacity }}>
          <circle cx="0" cy="0" r="50" fill="none" stroke="url(#blueGradient)" stroke-width="3.5" opacity="0.9" filter="url(#deepShadow)"/>
          <g fill="#00cfff" filter="url(#ultraGlow)">
            <animateTransform attributeName="transform" type="rotate" from="0" to="-360" dur="3s" repeatCount="indefinite"/>
            <path d="M0,0 A50,50 0 0,1 35.36,-35.36 L17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 35.36,35.36 L17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,35.36 L-17.68,17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -35.36,-35.36 L-17.68,-17.68 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 50,0 L25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,50 L0,25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 -50,0 L-25,0 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <path d="M0,0 A50,50 0 0,1 0,-50 L0,-25 A25,25 0 0,0 0,0 Z" opacity="0.9"/>
            <circle cx="0" cy="0" r="10" fill="url(#blueGradient)" opacity="1" filter="url(#extremeGlow)"/>
          </g>
        </g>
      </svg>
      
      <DoorContainer fullPage={fullPage}>
        <VaultDoor isOpen={isOpen} viewBox="0 0 1920 1080" preserveAspectRatio="none">
          {/* Left Vault Door - Using the specified path */}
          <DoorHalf
            isOpen={isOpen}
            isLeft={true}
            d="
              M0 0
              L960 0
              L960 270
              L850 360
              L850 720
              L960 810
              L960 1080
              L0 1080
              Z"
          />
          {/* Right Vault Door - Using the specified path */}
          <DoorHalf
            isOpen={isOpen}
            isLeft={false}
            d="
              M1920 0
              L960 0
              L960 270
              L850 360
              L850 720
              L960 810
              L960 1080
              L1920 1080
              Z"
          />
        </VaultDoor>
        
        {/* Door Frame */}
        <DoorFrame show={true}>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1920 1080"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0 }}
          >
            {/* Outer frame - Reduced glow */}
            <rect
              x="0"
              y="0"
              width="1920"
              height="1080"
              fill="none"
              stroke="#00CFFF"
              strokeWidth="6"
              filter="drop-shadow(0 0 10px rgba(0, 207, 255, 0.7)) drop-shadow(0 0 15px rgba(0, 207, 255, 0.5))"
            />
            
            {/* Inner frame details - Reduced glow */}
            <rect
              x="20"
              y="20"
              width="1880"
              height="1040"
              fill="none"
              stroke="#00CFFF"
              strokeWidth="3"
              strokeDasharray="15,8"
              opacity="0.8"
              filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.6))"
            />
            
            {/* Corner accents - Reduced glow */}
            <path
              d="M0,0 L80,0 L0,80 Z"
              fill="#00CFFF"
              filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))"
            />
            <path
              d="M1920,0 L1840,0 L1920,80 Z"
              fill="#00CFFF"
              filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))"
            />
            <path
              d="M0,1080 L80,1080 L0,1000 Z"
              fill="#00CFFF"
              filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))"
            />
            <path
              d="M1920,1080 L1840,1080 L1920,1000 Z"
              fill="#00CFFF"
              filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))"
            />
            
            {/* 3D Sci-Fi Lock replacing the decorative circles */}
            <foreignObject x="860" y="440" width="200" height="200">
              <SciFiLock visible={lockerVisible} />
            </foreignObject>
          </svg>
        </DoorFrame>
        
        {/* Circuit Image with zoom effect - now matches door size */}
        <CircuitImage show={showCircuit} zoomLevel={circuitZoom} fullPage={fullPage} />
        
        {/* Circuit line following the vault door seam */}
        <CircuitLine show={showCircuit}>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1920 1080"
            preserveAspectRatio="none"
            style={{ position: 'absolute', top: 0, left: 0 }}
          >
            {/* Main circuit line - Reduced glow */}
            <path
              d="M960 0 L960 270 L850 360 L850 720 L960 810 L960 1080"
              fill="none"
              stroke="#00CFFF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="drop-shadow(0 0 10px rgba(0, 207, 255, 0.7)) drop-shadow(0 0 15px rgba(0, 207, 255, 0.5))"
            />
            
            {/* Circuit nodes - Reduced glow */}
            <circle cx="960" cy="270" r="12" fill="#00CFFF" filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))" />
            <circle cx="850" cy="360" r="12" fill="#00CFFF" filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))" />
            <circle cx="850" cy="720" r="12" fill="#00CFFF" filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))" />
            <circle cx="960" cy="810" r="12" fill="#00CFFF" filter="drop-shadow(0 0 8px rgba(0, 207, 255, 0.7))" />
            
            {/* Circuit nodes for additional detail - Reduced glow */}
            <circle cx="200" cy="100" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
            <circle cx="200" cy="200" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
            <circle cx="1720" cy="100" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
            <circle cx="1720" cy="200" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
            <circle cx="200" cy="980" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
            <circle cx="200" cy="880" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
            <circle cx="1720" cy="980" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
            <circle cx="1720" cy="880" r="8" fill="#00CFFF" opacity="0.8" filter="drop-shadow(0 0 6px rgba(0, 207, 255, 0.7))" />
          </svg>
        </CircuitLine>
      </DoorContainer>
    </PreloaderContainer>
  );
};

export default Preloader;
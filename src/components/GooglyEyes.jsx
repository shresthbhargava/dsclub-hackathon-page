import { useState, useEffect, useRef } from 'react';

export default function GooglyEyes() {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const calculateEyeTransform = (eyeElement) => {
    if (!eyeElement) return { x: 0, y: 0 };
    const rect = eyeElement.getBoundingClientRect();
    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;
    
    const angle = Math.atan2(mousePos.y - eyeCenterY, mousePos.x - eyeCenterX);
    
    // Max movement distance for the pupil
    const maxDist = rect.width / 4; 
    
    // Distance from mouse to eye center
    const dist = Math.hypot(mousePos.x - eyeCenterX, mousePos.y - eyeCenterY);
    // Move the pupil slightly less if the mouse is very close
    const actualDist = Math.min(maxDist, dist * 0.1);

    return {
      x: Math.cos(angle) * actualDist,
      y: Math.sin(angle) * actualDist,
    };
  };

  const leftEyeRef = useRef(null);
  const rightEyeRef = useRef(null);
  
  const leftPupil = calculateEyeTransform(leftEyeRef.current);
  const rightPupil = calculateEyeTransform(rightEyeRef.current);

  return (
    <div className="googly-eyes-container" ref={containerRef}>
      <div className="googly-eye" ref={leftEyeRef}>
        <div 
          className="googly-pupil" 
          style={{ transform: `translate(${leftPupil.x}px, ${leftPupil.y}px)` }}
        />
      </div>
      <div className="googly-eye" ref={rightEyeRef}>
        <div 
          className="googly-pupil" 
          style={{ transform: `translate(${rightPupil.x}px, ${rightPupil.y}px)` }}
        />
      </div>
    </div>
  );
}

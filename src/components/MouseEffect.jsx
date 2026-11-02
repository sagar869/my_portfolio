import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const MouseEffect = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Raw mouse coordinates
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);

  // Smooth physics spring for cursor trail
  const springConfig = { damping: 28, stiffness: 200, mass: 0.4 };
  const spotX = useSpring(mouseX, springConfig);
  const spotY = useSpring(mouseY, springConfig);

  // Dynamic radial mask following cursor coordinates for hover grid reveal
  const spotlightMask = useTransform(
    [spotX, spotY],
    ([x, y]) => `radial-gradient(circle 380px at ${x}px ${y}px, black 0%, rgba(0,0,0,0.5) 60%, transparent 100%)`
  );

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPrefersReducedMotion(true);
      return;
    }

    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('pointermove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('pointermove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (prefersReducedMotion) return null;

  return (
    <div
      style={{
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.4s ease',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* 1. Interactive Hover Grid Layer - Illuminated wherever the user moves / hovers */}
      <motion.div
        className="absolute inset-0 grid-pattern-hover pointer-events-none"
        style={{
          WebkitMaskImage: spotlightMask,
          maskImage: spotlightMask,
        }}
      />

      {/* 2. Soft Ambient Radial Light around the cursor */}
      <motion.div
        className="absolute w-[450px] h-[450px] rounded-full pointer-events-none"
        style={{
          x: spotX,
          y: spotY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.035) 0%, transparent 65%)',
        }}
      />
    </div>
  );
};

export default MouseEffect;

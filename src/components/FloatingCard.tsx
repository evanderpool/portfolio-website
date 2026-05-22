import React, { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface FloatingCardProps {
  children: React.ReactNode;
  /** offset the floating phase so cards don't all bob in sync */
  floatDelay?: number;
  className?: string;
}

const FloatingCard: React.FC<FloatingCardProps> = ({
  children,
  floatDelay = 0,
  className = '',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  // raw motion values for tilt
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  // spring-smoothed tilt
  const springCfg = { stiffness: 180, damping: 22, mass: 0.5 };
  const sRotateX = useSpring(rotateX, springCfg);
  const sRotateY = useSpring(rotateY, springCfg);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width; // 0–1
      const ny = (e.clientY - rect.top) / rect.height; // 0–1
      rotateY.set((nx - 0.5) * 22); // –11 … +11 deg
      rotateX.set(-(ny - 0.5) * 15); // –7.5 … +7.5 deg
      setSpotlight({ x: nx * 100, y: ny * 100 });
    },
    [rotateX, rotateY]
  );

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    setSpotlight({ x: 50, y: 50 });
  }, [rotateX, rotateY]);

  return (
    /* ── outer wrapper: handles the vertical float bob ── */
    <motion.div
      animate={{ y: [0, -11, 0] }}
      transition={{
        duration: 4.2,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: floatDelay,
      }}
    >
      {/* ── inner wrapper: handles 3-D tilt ── */}
      <motion.div
        ref={cardRef}
        className={`relative overflow-hidden cursor-pointer ${className}`}
        style={{
          rotateX: sRotateX,
          rotateY: sRotateY,
          transformStyle: 'preserve-3d',
          transformPerspective: 1200,
          boxShadow: isHovered
            ? '0 32px 80px rgba(0,0,0,0.65), 0 0 48px rgba(118,33,177,0.12)'
            : '0 18px 48px rgba(0,0,0,0.5)',
          transition: 'box-shadow 0.3s ease',
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.015 }}
      >
        {/* cursor spotlight */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: isHovered
              ? `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, rgba(215,226,234,0.09) 0%, transparent 58%)`
              : 'transparent',
            pointerEvents: 'none',
            zIndex: 2,
            transition: 'background 0.05s',
          }}
        />

        {children}
      </motion.div>
    </motion.div>
  );
};

export default FloatingCard;

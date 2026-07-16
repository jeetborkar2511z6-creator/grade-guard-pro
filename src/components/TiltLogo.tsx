import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';

interface TiltLogoProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

const TiltLogo: React.FC<TiltLogoProps> = ({ src, alt, className = "", containerClassName = "" }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate mouse position relative to the center of the component
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Adjust the divisor to control the tilt intensity (lower = more tilt)
    setRotateX(-y / 5);
    setRotateY(x / 5);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={containerClassName}
      style={{ perspective: 1000 }}
      animate={{
        y: [0, -10, 0], // subtle floating
      }}
      transition={{
        y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <motion.div
        animate={{ rotateX, rotateY }}
        transition={{ type: "spring", stiffness: 150, damping: 15 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <img 
          src={src} 
          alt={alt} 
          className={className}
          style={{ transform: "translateZ(50px)" }} // Pop out effect
        />
      </motion.div>
    </motion.div>
  );
};

export default TiltLogo;

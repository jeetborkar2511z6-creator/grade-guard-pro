import React, { useRef, useState } from 'react';

interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  desc: string;
  color?: string;
  glow?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, desc, color = "text-electric-cyan", glow = "hover:border-electric-cyan/50" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || isFocused) return;

    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleFocus = () => {
    setIsFocused(true);
    setOpacity(1);
  };

  const handleBlur = () => {
    setIsFocused(false);
    setOpacity(0);
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative glass-panel p-6 rounded-2xl bg-[#090914]/80 border border-white/10 transition-all duration-300 ${glow} group overflow-hidden`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,255,255,.06), transparent 40%)`,
        }}
      />
      
      <div className={`relative z-10 p-3 bg-white/5 inline-flex rounded-xl mb-4 group-hover:scale-110 group-hover:animate-pulse transition-transform ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="relative z-10 text-lg font-bold text-white mb-2">{title}</h3>
      <p className="relative z-10 text-sm text-gray-400">{desc}</p>
    </div>
  );
};

export default FeatureCard;

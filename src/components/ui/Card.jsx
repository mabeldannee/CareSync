import { useState } from 'react';
import { motion } from 'framer-motion';

export function Card({ children, className = '', onClick, hoverable = false, ...props }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setMousePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const Comp = onClick || hoverable ? motion.div : 'div';
  const motionProps = onClick || hoverable
    ? {
        whileHover: { scale: 1.02, y: -2 },
        transition: { type: 'spring', stiffness: 350, damping: 22 },
      }
    : {};

  return (
    <Comp
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card ${className}`}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      {...motionProps}
      {...props}
    >
      {/* Cursor spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 z-0"
        style={{
          opacity: mousePos.opacity,
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(46, 204, 155, 0.12), transparent 80%)`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </Comp>
  );
}

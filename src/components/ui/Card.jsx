import { motion } from 'framer-motion';

export function Card({ children, className = '', onClick, hoverable = false, ...props }) {
  const Comp = onClick || hoverable ? motion.div : 'div';
  const motionProps = onClick || hoverable
    ? {
        whileHover: { y: -2, boxShadow: '0 12px 40px rgba(0,0,0,0.35)' },
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }
    : {};

  return (
    <Comp
      onClick={onClick}
      className={`glass-card ${className}`}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
      {...motionProps}
      {...props}
    >
      {children}
    </Comp>
  );
}

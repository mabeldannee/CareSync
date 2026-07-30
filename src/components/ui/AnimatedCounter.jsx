import { useEffect, useState } from 'react';
import { useMotionValue, useTransform, animate } from 'framer-motion';

export function AnimatedCounter({ value, duration = 1.2 }) {
  const [displayValue, setDisplayValue] = useState(value);

  // Check if string contains suffix (e.g. "85%")
  const isPercent = typeof value === 'string' && value.endsWith('%');
  const numericTarget = typeof value === 'number'
    ? value
    : parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0;

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, numericTarget, {
      duration,
      ease: [0.32, 0.72, 0, 1],
    });

    const unsubscribe = rounded.on('change', (latest) => {
      setDisplayValue(isPercent ? `${latest}%` : latest);
    });

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [numericTarget, duration, isPercent]);

  return <span>{displayValue}</span>;
}

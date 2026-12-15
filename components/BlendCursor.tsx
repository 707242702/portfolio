
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, .cursor-pointer, [data-interactive]';

export const BlendCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isHollow, setIsHollow] = useState(false);
  const releaseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateMousePosition = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      const target = e.target as HTMLElement | null;
      setIsHovering(!!target?.closest(INTERACTIVE_SELECTOR));
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (releaseTimerRef.current) {
        window.clearTimeout(releaseTimerRef.current);
        releaseTimerRef.current = null;
      }
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      setIsHollow(true);
    };

    const handlePointerUp = () => {
      if (releaseTimerRef.current) window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = window.setTimeout(() => {
        setIsHollow(false);
        releaseTimerRef.current = null;
      }, 140);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
      setIsHollow(false);
    };

    window.addEventListener('pointermove', updateMousePosition, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', updateMousePosition);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      if (releaseTimerRef.current) window.clearTimeout(releaseTimerRef.current);
    };
  }, []);

  const size = isHollow ? 28 : 16;
  const scale = isHollow ? (isHovering ? 1.15 : 1) : isHovering ? 1.42 : 1;

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full mix-blend-difference pointer-events-none z-[9999] box-border"
      animate={{
        x: mousePosition.x - size / 2,
        y: mousePosition.y - size / 2,
        width: size,
        height: size,
        scale,
        opacity: isVisible ? 1 : 0,
        backgroundColor: isHollow ? 'rgba(255, 255, 255, 0)' : 'rgba(255, 255, 255, 1)',
        borderWidth: isHollow ? 2 : 0,
        borderColor: 'rgba(255, 255, 255, 1)',
      }}
      transition={{
        x: { type: 'spring', stiffness: 1000, damping: 50, mass: 0.1 },
        y: { type: 'spring', stiffness: 1000, damping: 50, mass: 0.1 },
        width: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
        height: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
        borderWidth: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
        backgroundColor: { duration: 0.18, ease: 'easeOut' },
        opacity: { duration: 0.15 },
      }}
      style={{ borderStyle: 'solid' }}
    />
  );
};

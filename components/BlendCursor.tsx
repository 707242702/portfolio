
import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, .cursor-pointer, [data-interactive]';

const SPRING_CONFIG = { stiffness: 1000, damping: 50, mass: 0.1 };

export const BlendCursor = React.memo(() => {
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const smoothX = useSpring(rawX, SPRING_CONFIG);
  const smoothY = useSpring(rawY, SPRING_CONFIG);

  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isHollow, setIsHollow] = useState(false);

  const visibleRef = useRef(false);
  const hoveringRef = useRef(false);
  const releaseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateMousePosition = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const nextHover = !!target?.closest(INTERACTIVE_SELECTOR);
      if (nextHover !== hoveringRef.current) {
        hoveringRef.current = nextHover;
        setIsHovering(nextHover);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (releaseTimerRef.current) {
        window.clearTimeout(releaseTimerRef.current);
        releaseTimerRef.current = null;
      }
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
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
      visibleRef.current = false;
      hoveringRef.current = false;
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
  }, [rawX, rawY]);

  const size = isHollow ? 28 : 16;
  const scale = isHollow ? (isHovering ? 1.15 : 1) : isHovering ? 1.42 : 1;

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full mix-blend-difference pointer-events-none z-[9999] box-border will-change-transform"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
        borderStyle: 'solid',
      }}
      animate={{
        width: size,
        height: size,
        scale,
        opacity: isVisible ? 1 : 0,
        backgroundColor: isHollow ? 'rgba(255, 255, 255, 0)' : 'rgba(255, 255, 255, 1)',
        borderWidth: isHollow ? 2 : 0,
        borderColor: 'rgba(255, 255, 255, 1)',
      }}
      transition={{
        width: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
        height: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
        borderWidth: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
        backgroundColor: { duration: 0.18, ease: 'easeOut' },
        opacity: { duration: 0.15 },
      }}
    />
  );
});

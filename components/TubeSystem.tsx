
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../types';
import { PATHS } from '../constants';

interface TubeSystemProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

const isMobile = (() => {
  if (typeof window === 'undefined') return false;
  return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
})();

const isSafari = (() => {
  if (typeof window === 'undefined') return false;
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
})();

// Mobile + Safari: skip filter entirely
const isLowPerfDevice = isMobile || isSafari;

const SECTION_D_TRANSITION = { duration: 1.4, ease: [0.4, 0, 0.2, 1] as const };
const IDLE_STROKE_WIDTH = [32, 36, 32];
const HOVER_STROKE_WIDTH = [38, 50, 38];
const IDLE_DRIFT_X = [0, 4, 0];
const IDLE_DRIFT_Y = [0, -4, 0];

export const TubeSystem: React.FC<TubeSystemProps> = React.memo(({ activeSection }) => {
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);

  return (
    <div className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none">
      <svg
        className="w-full h-full max-w-[1600px] max-h-[1200px]"
        viewBox="0 0 1000 800"
        preserveAspectRatio="xMidYMid slice"
        style={{ overflow: 'visible' }}
      >
        <defs>
            {/* 
              Filter for Hand-Drawn / Rough Paper Effect 
              Creates jagged edges and slight internal noise
            */}
            {/* Full filter for Chrome/Firefox */}
            <filter id="rough-paper" x="-20%" y="-20%" width="140%" height="140%" filterUnits="userSpaceOnUse">
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.03"
                    numOctaves="3"
                    seed="2"
                    result="noise"
                />
                <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="8"
                    xChannelSelector="R"
                    yChannelSelector="G"
                />
            </filter>
            {/* Lighter filter for Safari — 1 octave, scale 4 */}
            <filter id="rough-paper-lite" x="-20%" y="-20%" width="140%" height="140%" filterUnits="userSpaceOnUse">
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.03"
                    numOctaves="1"
                    seed="2"
                    result="noise"
                />
                <feDisplacementMap
                    in="SourceGraphic"
                    in2="noise"
                    scale="4"
                    xChannelSelector="R"
                    yChannelSelector="G"
                />
            </filter>
        </defs>

        <AnimatePresence>
          {PATHS.map((path, index) => {
            const isHovered = hoveredPath === path.id;

            return (
              <motion.g
                key={path.id}
                style={{ zIndex: path.zIndex }}
                className="pointer-events-auto cursor-pointer group"
                onMouseEnter={() => setHoveredPath(path.id)}
                onMouseLeave={() => setHoveredPath(null)}
              >
                {/* Background 'casing' - Wide hit area for easy interaction */}
                <motion.path
                  d={path.d[activeSection]}
                  stroke="transparent"
                  strokeWidth={120}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  animate={{ d: path.d[activeSection] }}
                  transition={SECTION_D_TRANSITION}
                />

                {/* Main Path - With Rough Filter Applied (desktop only) */}
                <motion.path
                  d={path.d[activeSection]}
                  stroke={path.color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  filter={isLowPerfDevice ? undefined : isSafari ? "url(#rough-paper-lite)" : "url(#rough-paper)"}
                  initial={false}
                  animate={
                    isLowPerfDevice ? {
                      // Mobile: no filter, static stroke
                      d: path.d[activeSection],
                      strokeWidth: isHovered ? 44 : 32,
                    } : isSafari ? {
                      // Safari: lite filter, no infinite animations — only morph on section change
                      d: path.d[activeSection],
                      strokeWidth: isHovered ? 44 : 32,
                    } : {
                      // Chrome/Firefox: full breathing + drift
                      d: path.d[activeSection],
                      strokeWidth: isHovered ? HOVER_STROKE_WIDTH : IDLE_STROKE_WIDTH,
                      x: isHovered ? 0 : IDLE_DRIFT_X,
                      y: isHovered ? 0 : IDLE_DRIFT_Y,
                    }
                  }
                  transition={
                    isLowPerfDevice || isSafari ? {
                      d: SECTION_D_TRANSITION,
                      strokeWidth: { duration: 0.3 },
                    } : {
                      d: SECTION_D_TRANSITION,
                      strokeWidth: {
                        duration: isHovered ? 0.8 : 4,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "loop",
                        delay: isHovered ? 0 : index * 0.7
                      },
                      x: {
                        duration: 12 + index * 2,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: index * 1.5
                      },
                      y: {
                        duration: 14 + index * 2,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: index * 2.5
                      }
                    }
                  }
                />
              </motion.g>
            );
          })}
        </AnimatePresence>
      </svg>
    </div>
  );
});

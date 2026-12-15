
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '../types';
import { PATHS } from '../constants';

interface TubeSystemProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
  previewSection?: Section | null;
}

const PATH_NUM_RE = /-?\d+(?:\.\d+)?/g;

// Blend two identically-structured SVG cubic-bezier path strings by `amount` (0..1)
// so hovering a role gently teases the destination layout and clicking continues
// smoothly from that mid-flight position straight to 100% without jumping back.
const blendPathD = (fromD: string, toD: string, amount: number): string => {
  const fromNums = fromD.match(PATH_NUM_RE)?.map(Number);
  const toNums = toD.match(PATH_NUM_RE)?.map(Number);
  if (!fromNums || !toNums || fromNums.length !== toNums.length) return fromD;
  let i = 0;
  return fromD.replace(PATH_NUM_RE, () => {
    const val = fromNums[i] + (toNums[i] - fromNums[i]) * amount;
    i += 1;
    return Number.isInteger(val) ? String(val) : val.toFixed(1);
  });
};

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

export const TubeSystem: React.FC<TubeSystemProps> = ({ activeSection, previewSection = null }) => {
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const isTeasing = activeSection === Section.HOME && !!previewSection && previewSection !== Section.HOME;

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
            const targetD = isTeasing && previewSection
              ? blendPathD(path.d[Section.HOME], path.d[previewSection], 0.22)
              : path.d[activeSection];
            const dTransition = isTeasing
              ? { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const }
              : { duration: 1.4, ease: [0.4, 0, 0.2, 1] as const };
            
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
                  initial={{ d: path.d[activeSection] }}
                  stroke="transparent"
                  strokeWidth={120} 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  animate={{ d: targetD }}
                  transition={dTransition}
                />

                {/* Main Path - With Rough Filter Applied (desktop only) */}
                <motion.path
                  stroke={path.color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  filter={isLowPerfDevice ? undefined : isSafari ? "url(#rough-paper-lite)" : "url(#rough-paper)"}
                  initial={{ d: path.d[activeSection], strokeWidth: 32 }}
                  animate={
                    isLowPerfDevice ? {
                      // Mobile: no filter, static stroke
                      d: targetD,
                      strokeWidth: isHovered ? 44 : 32,
                    } : isSafari ? {
                      // Safari: lite filter, no infinite animations — only morph on section change
                      d: targetD,
                      strokeWidth: isHovered ? 44 : 32,
                    } : {
                      // Chrome/Firefox: full breathing + drift
                      d: targetD,
                      strokeWidth: isHovered ? [38, 50, 38] : [32, 36, 32],
                      x: isHovered ? 0 : [0, 4, 0],
                      y: isHovered ? 0 : [0, -4, 0],
                    }
                  }
                  transition={
                    isLowPerfDevice || isSafari ? {
                      d: dTransition,
                      strokeWidth: { duration: 0.3 },
                    } : {
                      d: dTransition,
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
};

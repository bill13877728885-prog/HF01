/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface CharacterGuideProps {
  speaker: 'zoom' | 'zip';
  text: string;
  mood: 'happy' | 'excited' | 'thinking' | 'cheering' | 'idle';
  className?: string;
}

export const CharacterGuide: React.FC<CharacterGuideProps> = ({
  speaker,
  text,
  mood,
  className = ""
}) => {
  const isZoom = speaker === 'zoom';

  // Render Zoom the Bear or Zip the Squirrel
  return (
    <div className={`flex items-end gap-3 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border-4 ${isZoom ? 'border-amber-400' : 'border-orange-400'} ${className}`}>
      {/* Cartoon Speaker Visual */}
      <div className="relative flex-shrink-0">
        <motion.div
          animate={
            mood === 'cheering'
              ? { y: [0, -15, 0], scale: [1, 1.1, 1] }
              : mood === 'excited'
              ? { rotate: [-5, 5, -5, 5, 0], scale: 1.05 }
              : { y: [0, -4, 0] }
          }
          transition={{
            duration: mood === 'cheering' ? 0.6 : 1.5,
            repeat: mood === 'idle' ? Infinity : 0,
            ease: "easeInOut"
          }}
          className="w-20 h-20"
        >
          {isZoom ? (
            // Zoom the Bear SVG
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Ears */}
              <circle cx="28" cy="28" r="10" fill="#8B5A2B" stroke="#5C3A1A" strokeWidth="2" />
              <circle cx="28" cy="28" r="5" fill="#CD853F" />
              <circle cx="72" cy="28" r="10" fill="#8B5A2B" stroke="#5C3A1A" strokeWidth="2" />
              <circle cx="72" cy="28" r="5" fill="#CD853F" />
              {/* Head */}
              <circle cx="50" cy="50" r="28" fill="#A0522D" stroke="#5C3A1A" strokeWidth="3" />
              {/* Cheerful rosy cheeks */}
              <circle cx="34" cy="56" r="4.5" fill="#FF8A80" opacity="0.8" />
              <circle cx="66" cy="56" r="4.5" fill="#FF8A80" opacity="0.8" />
              {/* Snout */}
              <ellipse cx="50" cy="59" rx="11" ry="8" fill="#F8E3D0" stroke="#5C3A1A" strokeWidth="1.5" />
              {/* Nose */}
              <ellipse cx="50" cy="55" rx="5.5" ry="3.5" fill="#2C3E50" />
              {/* Eyes */}
              <circle cx="39" cy="46" r="4" fill="#2C3E50" />
              <circle cx="37.5" cy="44.5" r="1.5" fill="#FFFFFF" />
              <circle cx="61" cy="46" r="4" fill="#2C3E50" />
              <circle cx="59.5" cy="44.5" r="1.5" fill="#FFFFFF" />
              {/* Mouth/Moustache line */}
              <path d="M46,60 Q50,64 54,60" fill="none" stroke="#2C3E50" strokeWidth="2" strokeLinecap="round" />
              {/* Eyebrows */}
              <path d="M34,39 Q39,37 43,40" fill="none" stroke="#2C3E50" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M66,39 Q61,37 57,40" fill="none" stroke="#2C3E50" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          ) : (
            // Zip the Squirrel SVG
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Big fluffy tail */}
              <path d="M72,64 C86,64 92,36 84,24 C76,12 68,36 72,50 Z" fill="#D35400" stroke="#935116" strokeWidth="2.5" />
              <path d="M75,54 C82,54 85,38 80,32" fill="none" stroke="#E67E22" strokeWidth="2" strokeLinecap="round" />
              {/* Fluffy Tuft Ears */}
              <path d="M30,30 L38,15 L42,32 Z" fill="#E67E22" stroke="#935116" strokeWidth="2" />
              <path d="M36,25 L38,18" stroke="#D35400" strokeWidth="1.5" />
              <path d="M70,30 L62,15 L58,32 Z" fill="#E67E22" stroke="#935116" strokeWidth="2" />
              <path d="M64,25 L62,18" stroke="#D35400" strokeWidth="1.5" />
              {/* Head */}
              <circle cx="50" cy="48" r="24" fill="#E67E22" stroke="#935116" strokeWidth="2.5" />
              {/* Big Squirrel Cheeks */}
              <ellipse cx="32" cy="56" rx="8" ry="6" fill="#F39C12" />
              <ellipse cx="68" cy="56" rx="8" ry="6" fill="#F39C12" />
              {/* Rosy cheeks */}
              <circle cx="32" cy="53" r="3.5" fill="#FF8A80" opacity="0.8" />
              <circle cx="68" cy="53" r="3.5" fill="#FF8A80" opacity="0.8" />
              {/* Eyes */}
              <circle cx="38" cy="42" r="4.5" fill="#2C3E50" />
              <circle cx="36.5" cy="40.5" r="1.8" fill="#FFFFFF" />
              <circle cx="62" cy="42" r="4.5" fill="#2C3E50" />
              <circle cx="60.5" cy="40.5" r="1.8" fill="#FFFFFF" />
              {/* Muzzle */}
              <ellipse cx="50" cy="55" rx="8" ry="6" fill="#FCF3CF" stroke="#935116" strokeWidth="1.5" />
              <circle cx="50" cy="51.5" r="2" fill="#2C3E50" />
              <path d="M47,56 Q50,59 53,56" fill="none" stroke="#2C3E50" strokeWidth="1.8" strokeLinecap="round" />
              {/* Two cute buck teeth */}
              <rect x="47.5" y="58" width="2" height="3" fill="#FFFFFF" stroke="#2C3E50" strokeWidth="0.8" />
              <rect x="50.5" y="58" width="2" height="3" fill="#FFFFFF" stroke="#2C3E50" strokeWidth="0.8" />
            </svg>
          )}
        </motion.div>
        {/* Name Badge */}
        <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-xs font-bold text-white shadow-sm whitespace-nowrap ${isZoom ? 'bg-amber-600' : 'bg-orange-600'}`}>
          {isZoom ? 'Zoom 🐻' : 'Zip 🐿️'}
        </span>
      </div>

      {/* Speech Bubble */}
      <div className="flex-1 relative bg-stone-50 p-3 rounded-xl border border-stone-200">
        {/* Triangle Pointer */}
        <div className="absolute left-0 bottom-4 -translate-x-2 w-0 h-0 border-t-8 border-t-stone-200 border-r-8 border-r-stone-50 border-b-8 border-b-transparent"></div>
        <p className="text-stone-700 text-sm md:text-base leading-relaxed font-medium">
          {text}
        </p>
      </div>
    </div>
  );
};

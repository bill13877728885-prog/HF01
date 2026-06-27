/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface IllustrationProps {
  name: string;
  className?: string;
  color?: string;
}

export const Illustration: React.FC<IllustrationProps> = ({ name, className = "w-20 h-20", color = "#4B7BEC" }) => {
  // Return elegant custom SVG designs for each illustration key
  switch (name) {
    // --- Countries ---
    case 'china':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          {/* Circular badge background */}
          <circle cx="50" cy="50" r="45" fill="#FFE5E5" stroke="#FF4D4D" strokeWidth="3" />
          {/* Chinese Flag Shield/Pattern */}
          <rect x="25" y="30" width="50" height="34" rx="4" fill="#DE2910" />
          {/* Big Star */}
          <polygon points="35,40 33,46 38,42 32,42 37,46" fill="#FFDE00" />
          {/* 4 Small Stars */}
          <polygon points="41,35 40,38 43,36 40,36 42,38" fill="#FFDE00" transform="scale(0.8) translate(8, 4)" />
          <polygon points="44,39 43,42 46,40 43,40 45,42" fill="#FFDE00" transform="scale(0.8) translate(8, 4)" />
          <polygon points="44,44 43,47 46,45 43,45 45,47" fill="#FFDE00" transform="scale(0.8) translate(8, 4)" />
          <polygon points="41,48 40,51 43,49 40,49 42,51" fill="#FFDE00" transform="scale(0.8) translate(8, 4)" />
          {/* Great Wall Tower Minimalist */}
          <path d="M40,64 L60,64 L60,74 L40,74 Z" fill="#ECCC68" />
          <path d="M38,60 L62,60 L62,64 L38,64 Z" fill="#FFA502" />
          <path d="M42,56 L45,56 L45,60 L48,60 L48,56 L52,56 L52,60 L55,60 L55,56 L58,56 L58,60 L60,60 L60,56" stroke="#FFA502" strokeWidth="2" fill="none" />
        </svg>
      );
    case 'canada':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF0F2" stroke="#FF6B81" strokeWidth="3" />
          {/* Canada Flag Circle Shield */}
          <rect x="20" y="30" width="60" height="40" fill="#FFFFFF" rx="4" stroke="#FF4D4D" strokeWidth="1" />
          <rect x="20" y="30" width="15" height="40" fill="#FF4D4D" />
          <rect x="65" y="30" width="15" height="40" fill="#FF4D4D" />
          {/* Maple Leaf */}
          <path d="M50,38 L52,44 L58,42 L55,48 L62,50 L54,54 L56,62 L50,57 L44,62 L46,54 L38,50 L45,48 L42,44 L48,44 Z" fill="#FF4D4D" />
          <rect x="49" y="58" width="2" height="10" fill="#FF4D4D" />
        </svg>
      );
    case 'usa':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#ECEFFA" stroke="#3867D6" strokeWidth="3" />
          {/* US Shield */}
          <path d="M30,30 L70,30 C70,30 70,60 50,75 C30,60 30,30 30,30 Z" fill="#FFFFFF" stroke="#3867D6" strokeWidth="2" />
          {/* Red Stripes */}
          <rect x="36" y="45" width="4" height="23" fill="#FF4D4D" />
          <rect x="44" y="45" width="4" height="26" fill="#FF4D4D" />
          <rect x="52" y="45" width="4" height="26" fill="#FF4D4D" />
          <rect x="60" y="45" width="4" height="23" fill="#FF4D4D" />
          {/* Blue Canton */}
          <path d="M30,30 L70,30 L70,45 L30,45 Z" fill="#3867D6" />
          {/* Tiny Stars */}
          <circle cx="38" cy="37" r="1.5" fill="#FFFFFF" />
          <circle cx="46" cy="35" r="1.5" fill="#FFFFFF" />
          <circle cx="54" cy="37" r="1.5" fill="#FFFFFF" />
          <circle cx="62" cy="35" r="1.5" fill="#FFFFFF" />
          <circle cx="42" cy="41" r="1.5" fill="#FFFFFF" />
          <circle cx="50" cy="42" r="1.5" fill="#FFFFFF" />
          <circle cx="58" cy="41" r="1.5" fill="#FFFFFF" />
        </svg>
      );
    case 'uk':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#EBF3FF" stroke="#4B7BEC" strokeWidth="3" />
          {/* Union Jack Flag Shield */}
          <rect x="20" y="30" width="60" height="40" fill="#00247D" rx="4" />
          {/* Diagonals */}
          <line x1="20" y1="30" x2="80" y2="70" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="20" y1="30" x2="80" y2="70" stroke="#CF142B" strokeWidth="2" />
          <line x1="80" y1="30" x2="20" y2="70" stroke="#FFFFFF" strokeWidth="5" />
          <line x1="80" y1="30" x2="20" y2="70" stroke="#CF142B" strokeWidth="2" />
          {/* St George Cross */}
          <line x1="50" y1="30" x2="50" y2="70" stroke="#FFFFFF" strokeWidth="10" />
          <line x1="50" y1="30" x2="50" y2="70" stroke="#CF142B" strokeWidth="6" />
          <line x1="20" y1="50" x2="80" y2="50" stroke="#FFFFFF" strokeWidth="10" />
          <line x1="20" y1="50" x2="80" y2="50" stroke="#CF142B" strokeWidth="6" />
        </svg>
      );

    // --- School ---
    case 'teacher':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#E8F8F5" stroke="#10AC84" strokeWidth="3" />
          {/* Blackboard back */}
          <rect x="25" y="22" width="50" height="25" rx="2" fill="#1E3F20" stroke="#84817A" strokeWidth="2" />
          <text x="50" y="38" fontSize="10" fill="#FFFFFF" textAnchor="middle" fontFamily="monospace">A B C</text>
          {/* Teacher body */}
          {/* Hair */}
          <path d="M38,55 C38,40 62,40 62,55" fill="#57606F" />
          <circle cx="50" cy="56" r="10" fill="#FFE0BD" />
          {/* Hair buns / details */}
          <circle cx="42" cy="48" r="4" fill="#57606F" />
          <circle cx="58" cy="48" r="4" fill="#57606F" />
          {/* Glasses */}
          <rect x="42" y="53" width="6" height="4" rx="1" fill="none" stroke="#2C3E50" strokeWidth="1.5" />
          <rect x="52" y="53" width="6" height="4" rx="1" fill="none" stroke="#2C3E50" strokeWidth="1.5" />
          <line x1="48" y1="55" x2="52" y2="55" stroke="#2C3E50" strokeWidth="1.5" />
          {/* Smile */}
          <path d="M47,61 Q50,64 53,61" fill="none" stroke="#E84118" strokeWidth="1.5" strokeLinecap="round" />
          {/* Shirt and pointer stick */}
          <path d="M35,76 L65,76 L60,66 L40,66 Z" fill="#10AC84" />
          <line x1="32" y1="72" x2="42" y2="52" stroke="#D2AD7F" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'student':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF5EB" stroke="#FF9F43" strokeWidth="3" />
          {/* Backpack straps */}
          <path d="M35,68 C35,60 40,58 40,68 Z" fill="none" stroke="#FF3F34" strokeWidth="3" />
          <path d="M65,68 C65,60 60,58 60,68 Z" fill="none" stroke="#FF3F34" strokeWidth="3" />
          {/* Student head */}
          <circle cx="50" cy="50" r="12" fill="#FFD2A1" />
          {/* Cap */}
          <path d="M36,46 C36,36 64,36 64,46" fill="#1E90FF" />
          <path d="M50,38 L50,34" stroke="#FFD214" strokeWidth="3" />
          <path d="M50,44 L70,44" stroke="#1E90FF" strokeWidth="4" strokeLinecap="round" />
          {/* Eyes & smile */}
          <circle cx="46" cy="49" r="1.5" fill="#2C3E50" />
          <circle cx="54" cy="49" r="1.5" fill="#2C3E50" />
          <path d="M47,54 Q50,57 53,54" fill="none" stroke="#FF5252" strokeWidth="2" strokeLinecap="round" />
          {/* Yellow shirt with star */}
          <path d="M36,75 L64,75 L58,62 L42,62 Z" fill="#FFC312" />
          <polygon points="50,64 52,68 56,68 53,70 54,74 50,71 46,74 47,70 44,68 48,68" fill="#FFFFFF" />
        </svg>
      );
    case 'boy':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#E6FAFF" stroke="#0ABDE3" strokeWidth="3" />
          {/* Cute cartoon boy face */}
          <circle cx="50" cy="52" r="14" fill="#FFD2A1" />
          {/* Spiky brown hair */}
          <path d="M33,48 C30,42 38,36 42,40 C45,35 50,38 52,39 C55,34 60,37 63,42 C67,39 69,45 66,50 Z" fill="#747D8C" />
          {/* Cute large cartoon eyes */}
          <circle cx="45" cy="51" r="2.5" fill="#2C3E50" />
          <circle cx="44" cy="50" r="0.8" fill="#FFFFFF" />
          <circle cx="55" cy="51" r="2.5" fill="#2C3E50" />
          <circle cx="54" cy="50" r="0.8" fill="#FFFFFF" />
          {/* Rosy cheeks */}
          <circle cx="40" cy="56" r="2" fill="#FF8A80" opacity="0.6" />
          <circle cx="60" cy="56" r="2" fill="#FF8A80" opacity="0.6" />
          {/* Smile */}
          <path d="M47,57 Q50,61 53,57" fill="none" stroke="#2C3E50" strokeWidth="2" strokeLinecap="round" />
          {/* Blue collar shirt */}
          <path d="M38,76 L62,76 L58,65 L42,65 Z" fill="#0ABDE3" />
          <polygon points="50,68 44,65 50,72 56,65" fill="#FFFFFF" />
        </svg>
      );
    case 'girl':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF0F2" stroke="#EE5253" strokeWidth="3" />
          {/* Girl side pigtails */}
          <circle cx="32" cy="46" r="6" fill="#2F3542" />
          <circle cx="68" cy="46" r="6" fill="#2F3542" />
          {/* Pigtail hair ties */}
          <circle cx="34" cy="49" r="2" fill="#FF4757" />
          <circle cx="66" cy="49" r="2" fill="#FF4757" />
          {/* Girl head */}
          <circle cx="50" cy="51" r="14" fill="#FFD2A1" />
          {/* Black hair with bangs */}
          <path d="M35,46 C35,34 65,34 65,46 C65,46 60,40 50,42 C40,40 35,46 35,46 Z" fill="#2F3542" />
          {/* Eyes with eyelashes */}
          <path d="M42,50 C43,48 47,48 48,50" fill="none" stroke="#2F3542" strokeWidth="2" strokeLinecap="round" />
          <circle cx="45" cy="52" r="2" fill="#2F3542" />
          <path d="M52,50 C53,48 57,48 58,50" fill="none" stroke="#2F3542" strokeWidth="2" strokeLinecap="round" />
          <circle cx="55" cy="52" r="2" fill="#2F3542" />
          {/* Rosy cheeks */}
          <circle cx="41" cy="57" r="3" fill="#FF4757" opacity="0.5" />
          <circle cx="59" cy="57" r="3" fill="#FF4757" opacity="0.5" />
          {/* Open happy smile */}
          <path d="M46,58 C46,58 50,63 54,58" fill="none" stroke="#2F3542" strokeWidth="2" strokeLinecap="round" />
          {/* Pink dress with collar */}
          <path d="M38,76 L62,76 L58,64 L42,64 Z" fill="#EE5253" />
          <path d="M42,64 Q50,68 58,64" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );

    // --- Family ---
    case 'father':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#E6F4FF" stroke="#54A0FF" strokeWidth="3" />
          {/* Father figure */}
          <circle cx="50" cy="48" r="13" fill="#FFD2A1" />
          {/* Short neat brown hair */}
          <path d="M36,44 C36,36 64,36 64,44 Z" fill="#57606F" />
          {/* Glasses for intellectual dad look */}
          <rect x="42" y="46" width="6" height="4" rx="1" fill="none" stroke="#1E272C" strokeWidth="1.5" />
          <rect x="52" y="46" width="6" height="4" rx="1" fill="none" stroke="#1E272C" strokeWidth="1.5" />
          <line x1="48" y1="48" x2="52" y2="48" stroke="#1E272C" strokeWidth="1.5" />
          {/* Eyes and kind mustache or happy mouth */}
          <path d="M47,54 Q50,57 53,54" fill="none" stroke="#1E272C" strokeWidth="1.8" strokeLinecap="round" />
          {/* Green shirt with blue tie */}
          <path d="M36,75 L64,75 L58,60 L42,60 Z" fill="#10AC84" />
          <polygon points="50,60 47,68 50,74 53,68" fill="#54A0FF" />
        </svg>
      );
    case 'mother':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF0F2" stroke="#FF6B81" strokeWidth="3" />
          {/* Mother figure */}
          {/* Beautiful wavy brown hair */}
          <path d="M34,50 C30,42 34,32 50,32 C66,32 70,42 66,50 C66,50 69,54 65,58 C65,58 60,60 50,60 C40,60 35,58 35,58 Z" fill="#8B4513" />
          <circle cx="50" cy="48" r="11" fill="#FFD2A1" />
          {/* Gentle eyes with eyelashes */}
          <circle cx="46" cy="47" r="1.5" fill="#2C3E50" />
          <circle cx="54" cy="47" r="1.5" fill="#2C3E50" />
          {/* Rosy cheeks */}
          <circle cx="42" cy="52" r="2" fill="#FF4757" opacity="0.4" />
          <circle cx="58" cy="52" r="2" fill="#FF4757" opacity="0.4" />
          {/* Gentle happy smile */}
          <path d="M47,52 Q50,55 53,52" fill="none" stroke="#FF4D4D" strokeWidth="2" strokeLinecap="round" />
          {/* Elegant pink blouse with yellow flower */}
          <path d="M37,75 L63,75 L58,58 L42,58 Z" fill="#FF6B81" />
          <circle cx="50" cy="64" r="2" fill="#FFD214" />
          <circle cx="47" cy="64" r="1" fill="#FFFFFF" />
          <circle cx="53" cy="64" r="1" fill="#FFFFFF" />
          <circle cx="50" cy="61" r="1" fill="#FFFFFF" />
          <circle cx="50" cy="67" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'brother':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#EBFAF2" stroke="#20BF6B" strokeWidth="3" />
          {/* Brother with sport cap and active smile */}
          <circle cx="50" cy="50" r="12" fill="#FFD2A1" />
          <path d="M36,45 C36,36 64,36 64,45" fill="#FF9F43" />
          <path d="M50,43 L68,39" stroke="#FF9F43" strokeWidth="3" strokeLinecap="round" />
          <circle cx="46" cy="49" r="1.5" fill="#2D3436" />
          <circle cx="54" cy="49" r="1.5" fill="#2D3436" />
          <path d="M47,54 Q50,58 53,54" fill="none" stroke="#FF3F34" strokeWidth="2" strokeLinecap="round" />
          {/* Sporty blue tank top */}
          <path d="M38,75 L62,75 L57,61 L43,61 Z" fill="#4B7BEC" />
          <text x="50" y="70" fontSize="8" fill="#FFFFFF" textAnchor="middle" fontWeight="bold">99</text>
        </svg>
      );
    case 'sister':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF5FA" stroke="#FF9FF3" strokeWidth="3" />
          {/* Little sister with dual buns */}
          <circle cx="36" cy="38" r="5" fill="#2C3E50" />
          <circle cx="64" cy="38" r="5" fill="#2C3E50" />
          {/* Hair ties */}
          <circle cx="36" cy="42" r="2" fill="#FFC312" />
          <circle cx="64" cy="42" r="2" fill="#FFC312" />
          <circle cx="50" cy="50" r="12" fill="#FFD2A1" />
          <circle cx="45" cy="49" r="1.5" fill="#2C3E50" />
          <circle cx="55" cy="49" r="1.5" fill="#2C3E50" />
          <path d="M47,54 Q50,57 53,54" fill="none" stroke="#EE5253" strokeWidth="2" strokeLinecap="round" />
          {/* Yellow dress */}
          <path d="M38,75 L62,75 L56,61 L44,61 Z" fill="#FFC312" />
        </svg>
      );
    case 'grandfather':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#F3EBF9" stroke="#A55EEA" strokeWidth="3" />
          {/* Grandpa with glasses, bald head on top, gray hair on sides */}
          <path d="M35,50 C33,48 33,40 50,40 C67,40 67,48 65,50" stroke="#7F8C8D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="50" cy="52" r="12" fill="#FFD2A1" />
          {/* White/gray side hair */}
          <circle cx="38" cy="50" r="4" fill="#BDC3C7" />
          <circle cx="62" cy="50" r="4" fill="#BDC3C7" />
          {/* Round glasses */}
          <circle cx="44" cy="51" r="4.5" fill="none" stroke="#2C3E50" strokeWidth="1.5" />
          <circle cx="56" cy="51" r="4.5" fill="none" stroke="#2C3E50" strokeWidth="1.5" />
          <line x1="48.5" y1="51" x2="51.5" y2="51" stroke="#2C3E50" strokeWidth="1.5" />
          {/* Smile and white mustache */}
          <path d="M45,58 Q50,62 55,58" fill="none" stroke="#2C3E50" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M44,57 Q50,54 56,57" stroke="#ECEFF1" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          {/* Purple vest with shirt */}
          <path d="M38,76 L62,76 L58,63 L42,63 Z" fill="#9C88FF" />
          <polygon points="50,63 46,63 50,70" fill="#FFFFFF" />
          <polygon points="50,63 54,63 50,70" fill="#FFFFFF" />
        </svg>
      );
    case 'grandmother':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF8F1" stroke="#FD9644" strokeWidth="3" />
          {/* Grandma with cute white hair bun */}
          <circle cx="50" cy="35" r="6" fill="#DCDDE1" />
          <circle cx="50" cy="51" r="12" fill="#FFD2A1" />
          {/* Hair swooping down */}
          <path d="M36,46 C36,38 64,38 64,46 Z" fill="#DCDDE1" />
          {/* Kindly eyes */}
          <path d="M43,49 Q45,47 47,49" fill="none" stroke="#2F3640" strokeWidth="2" strokeLinecap="round" />
          <path d="M53,49 Q55,47 57,49" fill="none" stroke="#2F3640" strokeWidth="2" strokeLinecap="round" />
          {/* Smile and rosy sweet cheeks */}
          <path d="M46,55 Q50,58 54,55" fill="none" stroke="#E84118" strokeWidth="2" strokeLinecap="round" />
          <circle cx="41" cy="53" r="2.5" fill="#FF7675" opacity="0.4" />
          <circle cx="59" cy="53" r="2.5" fill="#FF7675" opacity="0.4" />
          {/* Orange traditional collared dress */}
          <path d="M38,76 L62,76 L57,62 L43,62 Z" fill="#FD9644" />
          <circle cx="50" cy="65" r="1.5" fill="#FFD214" />
          <circle cx="50" cy="69" r="1.5" fill="#FFD214" />
        </svg>
      );

    // --- Zoo Adjectives ---
    case 'tall':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFFDF0" stroke="#ECCC68" strokeWidth="3" />
          {/* Giraffe neck reaching extremely high */}
          <rect x="42" y="25" width="16" height="55" fill="#F7D794" rx="3" />
          {/* Brown spot circles */}
          <circle cx="50" cy="35" r="3" fill="#CF8A4F" />
          <circle cx="47" cy="48" r="4" fill="#CF8A4F" />
          <circle cx="53" cy="58" r="3.5" fill="#CF8A4F" />
          <circle cx="48" cy="68" r="4" fill="#CF8A4F" />
          {/* Giraffe ears on top of cut frame */}
          <path d="M42,25 C39,18 43,15 45,25 Z" fill="#CF8A4F" />
          <path d="M58,25 C61,18 57,15 55,25 Z" fill="#CF8A4F" />
          {/* Height indicators */}
          <path d="M25,20 L25,75" stroke="#FF4757" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M21,20 L29,20" stroke="#FF4757" strokeWidth="2" />
          <path d="M21,75 L29,75" stroke="#FF4757" strokeWidth="2" />
          <polygon points="25,16 21,22 29,22" fill="#FF4757" />
          <polygon points="25,79 21,73 29,73" fill="#FF4757" />
        </svg>
      );
    case 'short':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF5E6" stroke="#FFA502" strokeWidth="3" />
          {/* Small short bear sitting down */}
          <circle cx="50" cy="62" r="16" fill="#D5A980" />
          <circle cx="50" cy="44" r="11" fill="#D5A980" />
          {/* Bear ears */}
          <circle cx="41" cy="36" r="4" fill="#B38A65" />
          <circle cx="59" cy="36" r="4" fill="#B38A65" />
          {/* Snout and eyes */}
          <circle cx="50" cy="47" r="4" fill="#F8E3D0" />
          <ellipse cx="50" cy="45" rx="1.5" ry="1" fill="#2C3E50" />
          <circle cx="46" cy="43" r="1" fill="#2C3E50" />
          <circle cx="54" cy="43" r="1" fill="#2C3E50" />
          {/* Tummy highlight */}
          <circle cx="50" cy="62" r="9" fill="#F8E3D0" />
          {/* Paws */}
          <circle cx="36" cy="68" r="4" fill="#B38A65" />
          <circle cx="64" cy="68" r="4" fill="#B38A65" />
          {/* Small height indicator */}
          <path d="M25,40 L25,75" stroke="#20BF6B" strokeWidth="2" strokeDasharray="3 3" />
          <path d="M21,40 L29,40" stroke="#20BF6B" strokeWidth="2" />
          <path d="M21,75 L29,75" stroke="#20BF6B" strokeWidth="2" />
        </svg>
      );
    case 'fat':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFEAEB" stroke="#FF6B81" strokeWidth="3" />
          {/* A round fat cat */}
          <circle cx="50" cy="55" r="26" fill="#FCA3B7" />
          {/* Cat ears */}
          <polygon points="30,38 34,22 46,32" fill="#E8417A" />
          <polygon points="70,38 66,22 54,32" fill="#E8417A" />
          {/* Eyes with squint of content */}
          <path d="M38,48 Q42,52 44,48" fill="none" stroke="#2C3E50" strokeWidth="2" strokeLinecap="round" />
          <path d="M62,48 Q58,52 56,48" fill="none" stroke="#2C3E50" strokeWidth="2" strokeLinecap="round" />
          {/* Pink nose & whiskers */}
          <polygon points="50,51 47,48 53,48" fill="#E8417A" />
          <line x1="32" y1="53" x2="42" y2="53" stroke="#2C3E50" strokeWidth="1.5" />
          <line x1="34" y1="59" x2="43" y2="56" stroke="#2C3E50" strokeWidth="1.5" />
          <line x1="68" y1="53" x2="58" y2="53" stroke="#2C3E50" strokeWidth="1.5" />
          <line x1="66" y1="59" x2="57" y2="56" stroke="#2C3E50" strokeWidth="1.5" />
          {/* Rosy belly */}
          <circle cx="50" cy="62" r="14" fill="#FFF0F2" opacity="0.8" />
        </svg>
      );
    case 'thin':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#EBFAF2" stroke="#2ED573" strokeWidth="3" />
          {/* A very skinny, happy stretching monkey/kitten */}
          <rect x="46" y="25" width="8" height="48" fill="#2ED573" rx="4" />
          <circle cx="50" cy="24" r="10" fill="#2ED573" />
          {/* Ears */}
          <circle cx="40" cy="22" r="3" fill="#26AF5F" />
          <circle cx="60" cy="22" r="3" fill="#26AF5F" />
          {/* Eyes and smile */}
          <circle cx="47" cy="22" r="1" fill="#FFFFFF" />
          <circle cx="53" cy="22" r="1" fill="#FFFFFF" />
          <path d="M48,27 Q50,29 52,27" stroke="#FFFFFF" strokeWidth="1" fill="none" />
          {/* Long thin tail */}
          <path d="M50,70 Q65,70 60,50 Q55,30 68,25" fill="none" stroke="#2ED573" strokeWidth="2.5" strokeLinecap="round" />
          {/* Skinny legs */}
          <line x1="45" y1="73" x2="42" y2="85" stroke="#2ED573" strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="73" x2="58" y2="85" stroke="#2ED573" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'big':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#EAF3FC" stroke="#1E90FF" strokeWidth="3" />
          {/* Giant whale taking up almost the whole circle */}
          <path d="M12,50 C12,30 55,20 85,38 C88,40 88,48 85,50 C75,54 60,58 45,58 C30,58 12,65 12,50 Z" fill="#1E90FF" />
          {/* Whale tail */}
          <path d="M82,41 L92,30 L90,44 L92,54 L84,45 Z" fill="#1E90FF" />
          {/* Water spout */}
          <path d="M50,26 C50,15 45,15 42,18 M50,26 C53,15 58,15 61,18" fill="none" stroke="#70A1FF" strokeWidth="2" strokeLinecap="round" />
          {/* Whales eye and sweet smile */}
          <circle cx="25" cy="42" r="2.5" fill="#FFFFFF" />
          <circle cx="25" cy="42" r="1" fill="#2C3E50" />
          <path d="M25,48 Q32,53 38,47" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'small':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#F1F3F9" stroke="#70A1FF" strokeWidth="3" />
          {/* Tiny grey mouse in the middle */}
          <circle cx="50" cy="58" r="9" fill="#A4B0BE" />
          <circle cx="50" cy="47" r="7" fill="#A4B0BE" />
          {/* Huge pink ears relative to body */}
          <circle cx="42" cy="40" r="4.5" fill="#FF8A80" stroke="#A4B0BE" strokeWidth="1.5" />
          <circle cx="58" cy="40" r="4.5" fill="#FF8A80" stroke="#A4B0BE" strokeWidth="1.5" />
          {/* Eyes and whiskers */}
          <circle cx="47" cy="45" r="1" fill="#2C3E50" />
          <circle cx="53" cy="45" r="1" fill="#2C3E50" />
          <circle cx="50" cy="49" r="1.5" fill="#FF4D4D" /> {/* pink nose */}
          <line x1="42" y1="49" x2="35" y2="48" stroke="#2C3E50" strokeWidth="0.8" />
          <line x1="42" y1="52" x2="36" y2="53" stroke="#2C3E50" strokeWidth="0.8" />
          <line x1="58" y1="49" x2="65" y2="48" stroke="#2C3E50" strokeWidth="0.8" />
          <line x1="58" y1="52" x2="64" y2="53" stroke="#2C3E50" strokeWidth="0.8" />
          {/* Long thin tail */}
          <path d="M50,67 Q42,75 50,78 Q58,80 55,70" fill="none" stroke="#FF8A80" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'elephant':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#F1F2F6" stroke="#A4B0BE" strokeWidth="3" />
          {/* Cute elephant face with big ears */}
          {/* Ears */}
          <ellipse cx="28" cy="46" rx="14" ry="18" fill="#A4B0BE" />
          <ellipse cx="28" cy="46" rx="9" ry="13" fill="#FF8A80" opacity="0.6" />
          <ellipse cx="72" cy="46" rx="14" ry="18" fill="#A4B0BE" />
          <ellipse cx="72" cy="46" rx="9" ry="13" fill="#FF8A80" opacity="0.6" />
          {/* Face */}
          <circle cx="50" cy="48" r="17" fill="#CED6E0" />
          {/* Eyes */}
          <circle cx="43" cy="43" r="2.5" fill="#2F3542" />
          <circle cx="42" cy="41" r="0.8" fill="#FFFFFF" />
          <circle cx="57" cy="43" r="2.5" fill="#2F3542" />
          <circle cx="56" cy="41" r="0.8" fill="#FFFFFF" />
          {/* Trunk */}
          <path d="M50,54 Q50,66 43,68 Q38,70 38,64" fill="none" stroke="#CED6E0" strokeWidth="7.5" strokeLinecap="round" />
          {/* White Tusks */}
          <path d="M38,52 C38,55 41,56 42,50 Z" fill="#FFFFFF" />
          <path d="M62,52 C62,55 59,56 58,50 Z" fill="#FFFFFF" />
        </svg>
      );
    case 'giraffe':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFFDEB" stroke="#ECCC68" strokeWidth="3" />
          {/* Giraffe cartoon head */}
          {/* Horns (ossicones) */}
          <line x1="44" y1="35" x2="41" y2="22" stroke="#ECCC68" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="41" cy="21" r="3" fill="#8B5A2B" />
          <line x1="56" y1="35" x2="59" y2="22" stroke="#ECCC68" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="59" cy="21" r="3" fill="#8B5A2B" />
          {/* Ears */}
          <path d="M36,38 C28,34 32,28 38,36 Z" fill="#ECCC68" />
          <path d="M64,38 C72,34 68,28 62,36 Z" fill="#ECCC68" />
          {/* Face */}
          <ellipse cx="50" cy="46" rx="14" ry="16" fill="#FFEAA7" />
          {/* Muzzle */}
          <ellipse cx="50" cy="56" rx="11" ry="8" fill="#FFF2CC" />
          <circle cx="46" cy="54" r="1.2" fill="#8B5A2B" />
          <circle cx="54" cy="54" r="1.2" fill="#8B5A2B" />
          {/* Kind Giraffe Eyes */}
          <circle cx="43" cy="42" r="2.2" fill="#2C3E50" />
          <circle cx="42" cy="40.5" r="0.7" fill="#FFFFFF" />
          <circle cx="57" cy="42" r="2.2" fill="#2C3E50" />
          <circle cx="56" cy="40.5" r="0.7" fill="#FFFFFF" />
          {/* Brown spots */}
          <circle cx="42" cy="50" r="1.5" fill="#D5A980" />
          <circle cx="58" cy="50" r="1.5" fill="#D5A980" />
        </svg>
      );

    // --- Classroom / Toys ---
    case 'desk':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#F4EFFF" stroke="#A29BFE" strokeWidth="3" />
          {/* Cute isometric/front classroom desk */}
          <rect x="22" y="36" width="56" height="12" rx="2" fill="#A29BFE" stroke="#6C5CE7" strokeWidth="1.5" />
          {/* Drawer part under desk */}
          <rect x="26" y="48" width="48" height="10" fill="#DFD8FC" />
          <circle cx="50" cy="53" r="2" fill="#6C5CE7" />
          {/* Desk Legs */}
          <line x1="28" y1="58" x2="28" y2="78" stroke="#6C5CE7" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="72" y1="58" x2="72" y2="78" stroke="#6C5CE7" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="34" y1="58" x2="34" y2="72" stroke="#A29BFE" strokeWidth="2" strokeLinecap="round" />
          <line x1="66" y1="58" x2="66" y2="72" stroke="#A29BFE" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'chair':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFFFEE" stroke="#FFEAA7" strokeWidth="3" />
          {/* Classroom wooden/yellow chair */}
          {/* Back support */}
          <rect x="36" y="24" width="28" height="8" rx="1" fill="#FFEAA7" stroke="#D5A980" strokeWidth="1.5" />
          <line x1="40" y1="32" x2="40" y2="50" stroke="#D5A980" strokeWidth="2.5" />
          <line x1="60" y1="32" x2="60" y2="50" stroke="#D5A980" strokeWidth="2.5" />
          {/* Seat */}
          <rect x="30" y="48" width="40" height="6" rx="1.5" fill="#FFEAA7" stroke="#D5A980" strokeWidth="1.5" />
          {/* Legs */}
          <line x1="34" y1="54" x2="34" y2="78" stroke="#D5A980" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="66" y1="54" x2="66" y2="78" stroke="#D5A980" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="40" y1="54" x2="43" y2="72" stroke="#F6D59A" strokeWidth="2" strokeLinecap="round" />
          <line x1="60" y1="54" x2="57" y2="72" stroke="#F6D59A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'cap':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#EAFEFE" stroke="#81ECEC" strokeWidth="3" />
          {/* Baseball cap / peak cap */}
          <path d="M25,58 C25,35 65,35 65,58 Z" fill="#00CEC9" stroke="#009794" strokeWidth="1.5" />
          {/* Cap peak/visor */}
          <path d="M55,54 L80,54 C80,54 82,62 65,62 L40,62 Z" fill="#81ECEC" stroke="#009794" strokeWidth="1.5" />
          {/* Cap button on top */}
          <circle cx="45" cy="38" r="3" fill="#FFF2CC" stroke="#009794" strokeWidth="1.5" />
          {/* Decorative stripes */}
          <path d="M45,38 Q35,46 32,58" fill="none" stroke="#FFF2CC" strokeWidth="2" />
          <path d="M45,38 Q52,46 56,58" fill="none" stroke="#FFF2CC" strokeWidth="2" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF0F0" stroke="#D63031" strokeWidth="3" />
          {/* Colorful beach/soccer ball */}
          <circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke="#2C3E50" strokeWidth="1.5" />
          {/* Curved panels */}
          <path d="M50,20 C40,30 40,70 50,80" fill="#D63031" stroke="#2C3E50" strokeWidth="1.5" />
          <path d="M50,20 C60,30 60,70 50,80" fill="#FFAD14" stroke="#2C3E50" strokeWidth="1.5" />
          <path d="M20,50 C30,40 70,40 80,50" fill="#0984E3" stroke="#2C3E50" strokeWidth="1.5" />
          <path d="M20,50 C30,60 70,60 80,50" fill="#20BF6B" stroke="#2C3E50" strokeWidth="1.5" />
          {/* Center details */}
          <circle cx="50" cy="50" r="4" fill="#FFFFFF" stroke="#2C3E50" strokeWidth="1.5" />
        </svg>
      );
    case 'car':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#E6FEFC" stroke="#00CEC9" strokeWidth="3" />
          {/* Cute red/turquoise cartoon beetle toy car */}
          {/* Wheels */}
          <circle cx="36" cy="68" r="9" fill="#2D3436" />
          <circle cx="36" cy="68" r="4.5" fill="#DFE6E9" />
          <circle cx="64" cy="68" r="9" fill="#2D3436" />
          <circle cx="64" cy="68" r="4.5" fill="#DFE6E9" />
          {/* Car body */}
          <path d="M20,62 L22,50 C24,40 34,32 50,32 C66,32 76,40 78,50 L80,62 Z" fill="#00CEC9" />
          <path d="M18,62 L82,62 L82,68 L18,68 Z" fill="#009794" rx="2" />
          {/* Window */}
          <path d="M35,48 L48,48 L48,38 C40,38 36,43 35,48 Z" fill="#EFFFFE" />
          <path d="M65,48 L52,48 L52,38 C60,38 64,43 65,48 Z" fill="#EFFFFE" />
          {/* Headlight yellow */}
          <circle cx="23" cy="56" r="3" fill="#FFD214" />
        </svg>
      );
    case 'boat':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF3F0" stroke="#E17055" strokeWidth="3" />
          {/* Cute paper sailboat on waves */}
          {/* Water waves */}
          <path d="M15,70 Q32.5,65 50,70 Q67.5,75 85,70" fill="none" stroke="#74B9FF" strokeWidth="4" strokeLinecap="round" />
          <path d="M20,77 Q35,74 50,77 Q65,80 80,77" fill="none" stroke="#0984E3" strokeWidth="3" strokeLinecap="round" />
          {/* Boat hull */}
          <polygon points="26,52 74,52 64,68 36,68" fill="#E17055" stroke="#9E3A1F" strokeWidth="1.5" />
          {/* Mast */}
          <line x1="50" y1="20" x2="50" y2="52" stroke="#9E3A1F" strokeWidth="3" strokeLinecap="round" />
          {/* Triangle Sail */}
          <polygon points="50,22 70,44 50,44" fill="#FFEAA7" />
          <polygon points="50,25 35,40 50,40" fill="#FF7675" />
        </svg>
      );
    case 'map':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#EBF5FC" stroke="#0984E3" strokeWidth="3" />
          {/* Scroll scroll map with islands */}
          <rect x="24" y="24" width="52" height="52" rx="4" fill="#F9F1DC" stroke="#84817A" strokeWidth="2.5" />
          {/* Island shapes green */}
          <path d="M30,34 Q36,30 42,34 Q46,42 38,45 Q30,42 30,34 Z" fill="#55EFC4" opacity="0.8" />
          <path d="M52,50 Q64,44 68,52 Q62,68 50,60 Q44,56 52,50 Z" fill="#20BF6B" opacity="0.8" />
          {/* Red dotted X-marks-the-spot trail */}
          <path d="M35,36 Q48,45 58,56" fill="none" stroke="#FF4D4D" strokeWidth="2" strokeDasharray="3 3" />
          <text x="58" y="64" fontSize="10" fill="#D63031" fontWeight="bold">X</text>
          {/* Grid lines */}
          <line x1="50" y1="24" x2="50" y2="76" stroke="#CAD3C8" strokeWidth="0.8" />
          <line x1="24" y1="50" x2="76" y2="50" stroke="#CAD3C8" strokeWidth="0.8" />
        </svg>
      );
    case 'box':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFFBF2" stroke="#FDCB6E" strokeWidth="3" />
          {/* Cute open cardboard toy box */}
          {/* Behind flaps */}
          <polygon points="26,45 16,35 40,35" fill="#D2A358" />
          <polygon points="74,45 84,35 60,35" fill="#D2A358" />
          {/* Toy peeking out (teddy bear head) */}
          <circle cx="50" cy="38" r="8" fill="#D5A980" />
          <circle cx="44" cy="32" r="2.5" fill="#B38A65" />
          <circle cx="56" cy="32" r="2.5" fill="#B38A65" />
          <ellipse cx="50" cy="40" rx="3" ry="2" fill="#F8E3D0" />
          {/* Front box body */}
          <rect x="26" y="45" width="48" height="30" fill="#FDCB6E" stroke="#D2A358" strokeWidth="1.5" />
          <polygon points="26,45 50,56 74,45 74,48 50,59 26,48" fill="#FFEAA7" />
          {/* Open flaps front */}
          <polygon points="26,45 12,50 26,58" fill="#FDCB6E" stroke="#D2A358" strokeWidth="1" />
          <polygon points="74,45 88,50 74,58" fill="#FDCB6E" stroke="#D2A358" strokeWidth="1" />
        </svg>
      );

    // --- Fruits ---
    case 'apple':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF1F0" stroke="#FF7675" strokeWidth="3" />
          {/* Stem and leaf */}
          <path d="M50,30 Q54,18 62,20" fill="none" stroke="#8B4513" strokeWidth="3" strokeLinecap="round" />
          <path d="M52,24 Q60,14 55,10 Q45,15 52,24 Z" fill="#2ECC71" />
          {/* Apple shape */}
          <path d="M50,33 C45,30 30,30 28,48 C26,64 42,75 50,71 C58,75 74,64 72,48 C70,30 55,30 50,33 Z" fill="#FF7675" stroke="#D63031" strokeWidth="1" />
          {/* Highlight sheen */}
          <ellipse cx="38" cy="42" rx="4" ry="7" fill="#FFFFFF" transform="rotate(-15 38 42)" opacity="0.6" />
        </svg>
      );
    case 'pear':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#F8FDF0" stroke="#BADC58" strokeWidth="3" />
          {/* Stem */}
          <path d="M50,28 Q52,18 48,15" fill="none" stroke="#7A5230" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M50,22 Q40,15 42,24 Z" fill="#2ECC71" />
          {/* Pear shape */}
          <path d="M50,28 C44,28 42,42 35,46 C28,50 26,68 40,73 C50,76 50,76 60,73 C74,68 72,50 65,46 C58,42 56,28 50,28 Z" fill="#BADC58" />
          {/* Rosy cheeks/highlights */}
          <ellipse cx="42" cy="60" rx="3" ry="5" fill="#FFF066" opacity="0.8" />
        </svg>
      );
    case 'orange':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF7F0" stroke="#FF9F43" strokeWidth="3" />
          {/* Orange round ball */}
          <circle cx="50" cy="54" r="23" fill="#FF9F43" />
          {/* Tiny brown stem on top */}
          <rect x="49" y="27" width="2" height="4" fill="#7A5230" />
          <path d="M50,29 Q58,23 54,26 Z" fill="#2ECC71" />
          {/* Textured spots */}
          <circle cx="40" cy="45" r="1" fill="#D35400" />
          <circle cx="62" cy="48" r="1" fill="#D35400" />
          <circle cx="44" cy="62" r="1" fill="#D35400" />
          <circle cx="56" cy="64" r="1" fill="#D35400" />
          <circle cx="36" cy="56" r="1" fill="#D35400" />
          <circle cx="50" cy="42" r="1.2" fill="#D35400" />
        </svg>
      );
    case 'banana':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFFFED" stroke="#F1C40F" strokeWidth="3" />
          {/* Curved yellow banana */}
          <path d="M25,32 C40,32 68,44 68,68 C68,70 65,71 63,68 C60,50 40,44 23,38 Z" fill="#F1C40F" />
          {/* Green tips */}
          <path d="M25,32 C23,34 22,36 23,38 L25,32 Z" fill="#27AE60" />
          <path d="M68,68 C66,71 63,72 63,68 Z" fill="#8E44AD" /> {/* dark brown end */}
          {/* Ridges */}
          <path d="M24,35 C38,38 64,48 65,68" fill="none" stroke="#D4AC0D" strokeWidth="1.5" />
        </svg>
      );
    case 'watermelon':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#EFFFEE" stroke="#2ECC71" strokeWidth="3" />
          {/* Red semi-circle slice with green rind */}
          <path d="M20,48 C20,70 80,70 80,48 Z" fill="#FF4D4D" />
          {/* Rind */}
          <path d="M16,48 C16,74 84,74 84,48 L80,48 C80,70 20,70 20,48 Z" fill="#2ECC71" />
          <path d="M18,48 C18,72 82,72 82,48 L80,48 C80,68 20,68 20,48 Z" fill="#FFFFFF" opacity="0.8" />
          {/* Watermelon seeds black */}
          <circle cx="35" cy="54" r="1.5" fill="#2D3436" />
          <circle cx="45" cy="58" r="1.5" fill="#2D3436" />
          <circle cx="55" cy="58" r="1.5" fill="#2D3436" />
          <circle cx="65" cy="54" r="1.5" fill="#2D3436" />
          <circle cx="50" cy="50" r="1.5" fill="#2D3436" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFF0F1" stroke="#E84118" strokeWidth="3" />
          {/* Leaf crown on top */}
          <path d="M36,26 Q50,34 64,26 Q50,20 36,26 Z" fill="#44BD32" />
          <polygon points="50,24 50,16 48,16" fill="#44BD32" />
          {/* Strawberry body heart-like shape pointing down */}
          <path d="M50,28 C64,28 72,42 66,62 C60,76 50,78 50,78 C50,78 40,76 34,62 C28,42 36,28 50,28 Z" fill="#E84118" />
          {/* Yellow seeds */}
          <ellipse cx="44" cy="38" rx="1" ry="1.5" fill="#F1C40F" />
          <ellipse cx="56" cy="38" rx="1" ry="1.5" fill="#F1C40F" />
          <ellipse cx="38" cy="48" rx="1" ry="1.5" fill="#F1C40F" />
          <ellipse cx="50" cy="48" rx="1" ry="1.5" fill="#F1C40F" />
          <ellipse cx="62" cy="48" rx="1" ry="1.5" fill="#F1C40F" />
          <ellipse cx="44" cy="58" rx="1" ry="1.5" fill="#F1C40F" />
          <ellipse cx="56" cy="58" rx="1" ry="1.5" fill="#F1C40F" />
          <ellipse cx="50" cy="68" rx="1" ry="1.5" fill="#F1C40F" />
        </svg>
      );
    case 'grape':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#F5EFFF" stroke="#9C88FF" strokeWidth="3" />
          {/* Grape bunch: overlapping circular purple grapes */}
          {/* Stem & curly vine */}
          <path d="M50,26 Q55,14 45,15" fill="none" stroke="#715234" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M52,20 C58,16 57,26 62,22" fill="none" stroke="#2ECC71" strokeWidth="1.5" strokeLinecap="round" />
          {/* Row 1 Grapes */}
          <circle cx="42" cy="34" r="6.5" fill="#9C88FF" />
          <circle cx="42" cy="34" r="3.5" fill="#B388FF" opacity="0.5" />
          <circle cx="50" cy="33" r="6.5" fill="#8C7AE6" />
          <circle cx="58" cy="34" r="6.5" fill="#9C88FF" />
          {/* Row 2 Grapes */}
          <circle cx="36" cy="44" r="6.5" fill="#8C7AE6" />
          <circle cx="45" cy="43" r="6.5" fill="#9C88FF" />
          <circle cx="54" cy="43" r="6.5" fill="#8C7AE6" />
          <circle cx="63" cy="44" r="6.5" fill="#9C88FF" />
          {/* Row 3 Grapes */}
          <circle cx="41" cy="53" r="6.5" fill="#9C88FF" />
          <circle cx="50" cy="53" r="6.5" fill="#8C7AE6" />
          <circle cx="59" cy="53" r="6.5" fill="#9C88FF" />
          {/* Row 4 Grapes */}
          <circle cx="45" cy="62" r="6.5" fill="#8C7AE6" />
          <circle cx="54" cy="62" r="6.5" fill="#9C88FF" />
          {/* Bottom Grape */}
          <circle cx="50" cy="70" r="6.5" fill="#8C7AE6" />
        </svg>
      );

    default:
      // Fallback nice generic icon star
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <circle cx="50" cy="50" r="45" fill="#FFFFE0" stroke="#FFD214" strokeWidth="3" />
          <polygon points="50,22 58,39 77,41 63,54 67,73 50,63 33,73 37,54 23,41 42,39" fill="#FFD214" stroke="#FFA502" strokeWidth="1.5" />
        </svg>
      );
  }
};

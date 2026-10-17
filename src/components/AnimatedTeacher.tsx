import React from "react";

/**
 * Animated Female Teacher Character
 * Original 2D vector illustration crafted in editorial style.
 * Dressed in Rust Red (#A3472F) and Warm Tan (#D7B58D) with Flame Orange (#E86C35) accents.
 * Incorporates subtle CSS idle motion, floating quadratic equation card, and geometric diagram.
 */
export const AnimatedTeacher: React.FC = () => {
  return (
    <div className="relative w-full max-w-[480px] mx-auto aspect-[4/5] flex items-center justify-center select-none">
      {/* Background Architectural Geometry Halo */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 500 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle geometric circles */}
        <circle
          cx="250"
          cy="280"
          r="190"
          stroke="#D7B58D"
          strokeWidth="1.2"
          strokeDasharray="6 6"
          opacity="0.45"
        />
        <circle
          cx="250"
          cy="280"
          r="140"
          stroke="#A3472F"
          strokeWidth="0.8"
          opacity="0.25"
        />
        {/* Coordinate Axis intersecting behind the character */}
        <line x1="60" y1="280" x2="440" y2="280" stroke="#D7B58D" strokeWidth="0.8" opacity="0.3" />
        <line x1="250" y1="90" x2="250" y2="470" stroke="#D7B58D" strokeWidth="0.8" opacity="0.3" />
        {/* Subtle geometric tangent triangles */}
        <polygon
          points="250,90 380,350 120,350"
          stroke="#A3472F"
          strokeWidth="0.75"
          opacity="0.15"
          fill="none"
        />
      </svg>

      {/* Main Vector Illustration with gentle floating breath animation */}
      <div className="relative z-10 w-full h-full flex items-center justify-center animate-float-gentle">
        <svg
          viewBox="0 0 500 600"
          className="w-full h-full drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="blazerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A3472F" />
              <stop offset="100%" stopColor="#873520" />
            </linearGradient>
            <linearGradient id="tanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E5C7A5" />
              <stop offset="100%" stopColor="#D7B58D" />
            </linearGradient>
            <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E86C35" />
              <stop offset="100%" stopColor="#D7B58D" />
            </linearGradient>
          </defs>

          {/* Hair back bun */}
          <ellipse cx="250" cy="170" rx="68" ry="72" fill="#241B16" />
          <circle cx="250" cy="120" r="32" fill="#241B16" />
          {/* Hair accessory: Flame orange minimal band */}
          <rect x="238" y="112" width="24" height="6" rx="3" fill="#E86C35" />

          {/* Neck */}
          <rect x="236" y="240" width="28" height="42" rx="4" fill="#EAD4BD" />

          {/* Shoulders & Upper Body / Rust Red Tailored Blazer */}
          <path
            d="M 140 370 C 140 310, 190 280, 250 280 C 310 280, 360 310, 360 370 L 375 560 L 125 560 Z"
            fill="url(#blazerGrad)"
          />

          {/* Inner Blouse / Warm Tan collar */}
          <polygon points="250,335 228,280 272,280" fill="#FAF7F2" />
          <polygon points="250,370 236,280 264,280" fill="url(#tanGrad)" opacity="0.9" />

          {/* Blazer lapels */}
          <path
            d="M 220 280 L 250 380 L 190 380 Z"
            fill="#873520"
            opacity="0.4"
          />
          <path
            d="M 280 280 L 250 380 L 310 380 Z"
            fill="#873520"
            opacity="0.4"
          />

          {/* Head & Face Contour */}
          <ellipse cx="250" cy="205" rx="48" ry="54" fill="#F4E2CF" />

          {/* Elegant Front Hair sweep */}
          <path
            d="M 205 185 C 220 155, 275 155, 295 185 C 275 170, 225 170, 205 185 Z"
            fill="#241B16"
          />
          <path
            d="M 203 190 C 205 160, 250 162, 250 185 Z"
            fill="#30251F"
          />

          {/* Eyebrows */}
          <path d="M 224 194 Q 236 190 244 195" stroke="#30251F" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M 256 195 Q 264 190 276 194" stroke="#30251F" strokeWidth="1.8" strokeLinecap="round" fill="none" />

          {/* Eyes (Subtle, confident smile expression) */}
          <path d="M 226 205 Q 235 210 244 205" stroke="#30251F" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M 256 205 Q 265 210 274 205" stroke="#30251F" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Minimal gold intellectual round frame spectacles */}
          <circle cx="235" cy="206" r="14" stroke="#D7B58D" strokeWidth="1.5" fill="none" />
          <circle cx="265" cy="206" r="14" stroke="#D7B58D" strokeWidth="1.5" fill="none" />
          <line x1="249" y1="206" x2="251" y2="206" stroke="#D7B58D" strokeWidth="1.5" />
          <line x1="221" y1="206" x2="213" y2="202" stroke="#D7B58D" strokeWidth="1.2" />
          <line x1="279" y1="206" x2="287" y2="202" stroke="#D7B58D" strokeWidth="1.2" />

          {/* Nose curve */}
          <path d="M 250 208 Q 252 218 247 222" stroke="#D7B58D" strokeWidth="1.2" strokeLinecap="round" fill="none" />

          {/* Warm, encouraging smile */}
          <path d="M 240 232 Q 250 238 260 232" stroke="#A3472F" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Gold Medalist Lapel Pin on Left Collar */}
          <g transform="translate(210, 335)">
            <circle cx="0" cy="0" r="7" fill="url(#goldRibbon)" />
            <polygon points="-4,6 0,16 4,6" fill="#E86C35" />
            <circle cx="0" cy="0" r="4.5" fill="#FAF7F2" opacity="0.9" />
            <text x="0" y="2.5" fontSize="5" fontWeight="bold" textAnchor="middle" fill="#A3472F">
              M
            </text>
          </g>

          {/* Right Arm: Raised with stylus towards the chalkboard card */}
          <path
            d="M 330 330 C 365 345, 385 320, 395 280 L 415 285 C 405 340, 370 380, 330 365 Z"
            fill="url(#blazerGrad)"
          />
          {/* Stylus in hand */}
          <ellipse cx="400" cy="272" rx="7" ry="11" fill="#EAD4BD" />
          <line x1="395" y1="280" x2="425" y2="225" stroke="#E86C35" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="425" cy="225" r="2.5" fill="#D7B58D" />

          {/* Left Arm: Holding notebook / mathematical proof tablet */}
          <path
            d="M 170 330 C 135 345, 120 400, 140 450 L 165 445 C 150 405, 160 365, 185 350 Z"
            fill="url(#blazerGrad)"
          />
          {/* Leather Math Binder */}
          <g transform="translate(130, 420) rotate(-12)">
            <rect x="0" y="0" width="70" height="90" rx="6" fill="#30251F" stroke="#D7B58D" strokeWidth="1.5" />
            <rect x="6" y="8" width="58" height="74" rx="4" fill="#FAF7F2" />
            {/* Grid and triangle inside the notebook */}
            <line x1="12" y1="20" x2="58" y2="20" stroke="#D7B58D" strokeWidth="0.8" />
            <line x1="12" y1="32" x2="58" y2="32" stroke="#D7B58D" strokeWidth="0.8" />
            <polygon points="20,70 50,70 35,42" stroke="#A3472F" strokeWidth="1.2" fill="none" />
            <circle cx="35" cy="56" r="14" stroke="#E86C35" strokeWidth="0.75" strokeDasharray="2 2" fill="none" />
          </g>
          {/* Left Hand fingers clasping binder */}
          <ellipse cx="150" cy="430" rx="8" ry="10" fill="#EAD4BD" />
        </svg>

        {/* Floating Quadratic Formula Equation Card */}
        <div className="absolute top-[8%] right-[-10px] md:right-[-25px] bg-[#FAF7F2]/95 backdrop-blur-md border border-[#D7B58D]/60 rounded-xl p-3.5 shadow-md shadow-[#30251F]/5 max-w-[210px] animate-float-slow">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-[#E86C35]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A3472F]">
              Conceptual Proof
            </span>
          </div>
          <div className="font-display italic text-[#30251F] text-sm md:text-base leading-tight">
            x = <span className="inline-block border-b border-[#30251F] pb-0.5">−b ± √(b² − 4ac)</span>
            <div className="text-center text-xs">2a</div>
          </div>
          <div className="text-[10px] text-[#776A60] mt-1 font-sans">
            Clear derivation over rote memory
          </div>
        </div>

        {/* Small Canadian Mathematics Specialty Badge */}
        <div className="absolute bottom-[16%] left-[-15px] md:left-[-30px] bg-[#FAF7F2]/95 backdrop-blur-md border border-[#A3472F]/30 rounded-xl px-3 py-2 shadow-md shadow-[#30251F]/5 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-[#A3472F]/10 flex items-center justify-center text-[#A3472F] font-bold text-xs">
            CA
          </div>
          <div>
            <div className="text-[12px] font-semibold text-[#30251F]">Canadian Curriculum</div>
            <div className="text-[10px] text-[#776A60]">High School & AP Math</div>
          </div>
        </div>
      </div>
    </div>
  );
};

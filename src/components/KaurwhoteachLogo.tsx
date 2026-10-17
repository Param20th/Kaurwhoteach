import React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Kaurwhoteach Primary Logo Icon
 * Faithfully matches the uploaded brand mark:
 * - Chocolate-rust squircle (#7E3B2B)
 * - Tan vertical stem & lower diagonal (#E8CCA8)
 * - Flame-orange checkmark forming the upper arm of "K" (#F26724)
 * - Circular presentation for the navigation corner
 */
export const KaurwhoteachLogo: React.FC<LogoProps> = ({
  className = "w-10 h-10 sm:w-11 sm:h-11",
  size,
}) => {
  return (
    <div
      className={`rounded-full overflow-hidden flex items-center justify-center shrink-0 bg-[#FAF6F0] border border-[#D7B58D]/60 shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:border-[#A3472F] ${className}`}
      style={size ? { width: size, height: size } : undefined}
      title="Kaurwhoteach"
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full p-0.5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Kaurwhoteach Logo"
      >
        {/* Soft background fill matching brand ivory */}
        <circle cx="100" cy="100" r="100" fill="#FAF6F0" />

        {/* Squircle in rich chocolate brown */}
        <rect
          x="32"
          y="32"
          width="136"
          height="136"
          rx="38"
          fill="#7E3B2B"
        />

        {/* Vertical Left Stem of "K" in warm tan */}
        <line
          x1="74"
          y1="64"
          x2="74"
          y2="136"
          stroke="#E8CCA8"
          strokeWidth="18"
          strokeLinecap="round"
        />

        {/* Lower Diagonal Leg of "K" in warm tan */}
        <line
          x1="94"
          y1="108"
          x2="132"
          y2="136"
          stroke="#E8CCA8"
          strokeWidth="18"
          strokeLinecap="round"
        />

        {/* Upper Checkmark in Flame Orange forming upper arm of "K" */}
        <path
          d="M 88 108 L 105 125 L 140 76"
          fill="none"
          stroke="#F26724"
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

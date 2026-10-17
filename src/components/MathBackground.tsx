import React from "react";

/**
 * Continuous Mathematical Background
 * Atmospheric, clearly visible (22%-26% opacity) mathematical vectors, coordinate curves,
 * calculus notations, and geometric diagrams that span the entire website.
 */
export const MathBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Defined geometric grid backdrop — visible and refined */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.11]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="math-grid-pattern" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="#8A331E"
              strokeWidth="1.1"
              strokeDasharray="2,5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#math-grid-pattern)" />
      </svg>

      {/* Floating mathematical equations & diagrams — noticeably darker and visible */}
      <div className="absolute inset-0 w-full h-full">
        {/* Upper Left - Pythagorean Theorem & Circle */}
        <div className="absolute top-[8%] left-[4%] opacity-[0.25] animate-float-slow text-[#8A331E]">
          <svg width="240" height="140" viewBox="0 0 240 140" fill="none">
            <circle cx="60" cy="65" r="48" stroke="#8A331E" strokeWidth="2.0" strokeDasharray="5 5" />
            <line x1="12" y1="65" x2="108" y2="65" stroke="#8A331E" strokeWidth="1.6" />
            <line x1="60" y1="17" x2="60" y2="113" stroke="#8A331E" strokeWidth="1.6" />
            <text x="124" y="60" fontFamily="'Playfair Display', serif" fontSize="20" fontStyle="italic" fontWeight="700" fill="#8A331E">
              x² + y² = r²
            </text>
            <text x="124" y="90" fontFamily="'Playfair Display', serif" fontSize="16" fontWeight="600" fill="#5E2A1B">
              a² + b² = c²
            </text>
          </svg>
        </div>

        {/* Upper Right - Coordinate parabola & Euler's identity */}
        <div className="absolute top-[13%] right-[5%] opacity-[0.24] animate-float-gentle text-[#8A331E]">
          <svg width="260" height="150" viewBox="0 0 260 150" fill="none">
            <path d="M 20 110 Q 75 15 130 110" stroke="#8A331E" strokeWidth="2.4" fill="none" />
            <line x1="10" y1="110" x2="145" y2="110" stroke="#5E2A1B" strokeWidth="1.6" />
            <line x1="75" y1="10" x2="75" y2="135" stroke="#5E2A1B" strokeWidth="1.6" />
            <text x="150" y="48" fontFamily="'Playfair Display', serif" fontSize="18" fontStyle="italic" fontWeight="700" fill="#8A331E">
              f(x) = ax² + bx + c
            </text>
            <text x="150" y="80" fontFamily="'Playfair Display', serif" fontSize="17" fontWeight="700" fill="#E86C35">
              e^(iπ) + 1 = 0
            </text>
          </svg>
        </div>

        {/* Mid Page Left - Calculus Integral */}
        <div className="absolute top-[38%] left-[2%] opacity-[0.25] animate-float-gentle text-[#8A331E]">
          <svg width="220" height="145" viewBox="0 0 220 145" fill="none">
            <text x="10" y="75" fontFamily="'Playfair Display', serif" fontSize="64" fontWeight="700" fill="#8A331E">
              ∫
            </text>
            <text x="50" y="52" fontFamily="'Playfair Display', serif" fontSize="23" fontStyle="italic" fontWeight="700" fill="#8A331E">
              f(x) dx
            </text>
            <text x="50" y="92" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="14" fontWeight="700" letterSpacing="0.08em" fill="#5E2A1B">
              lim x→∞ (1 + 1/x)ˣ = e
            </text>
          </svg>
        </div>

        {/* Mid Page Right - Trigonometry & Sine Wave */}
        <div className="absolute top-[44%] right-[3%] opacity-[0.24] animate-float-slow text-[#E86C35]">
          <svg width="280" height="135" viewBox="0 0 280 135" fill="none">
            <path
              d="M 10 60 Q 45 10 80 60 T 150 60 T 220 60"
              stroke="#8A331E"
              strokeWidth="2.2"
              fill="none"
            />
            <line x1="10" y1="60" x2="230" y2="60" stroke="#5E2A1B" strokeWidth="1.5" />
            <text x="15" y="104" fontFamily="'Playfair Display', serif" fontSize="17" fontStyle="italic" fontWeight="700" fill="#30251F">
              sin²θ + cos²θ = 1
            </text>
            <text x="175" y="104" fontFamily="'Playfair Display', serif" fontSize="20" fontWeight="700" fill="#8A331E">
              π ≈ 3.14159
            </text>
          </svg>
        </div>

        {/* Lower Mid - Cartesian Grid & Derivative */}
        <div className="absolute top-[68%] left-[5%] opacity-[0.25] animate-float-slow text-[#8A331E]">
          <svg width="260" height="145" viewBox="0 0 260 145" fill="none">
            <rect x="10" y="10" width="85" height="85" stroke="#8A331E" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="10" y1="95" x2="95" y2="10" stroke="#E86C35" strokeWidth="2.0" />
            <text x="110" y="48" fontFamily="'Playfair Display', serif" fontSize="22" fontStyle="italic" fontWeight="700" fill="#8A331E">
              dy/dx = f'(x)
            </text>
            <text x="110" y="80" fontFamily="'Playfair Display', serif" fontSize="17" fontWeight="700" fill="#30251F">
              √x · √(x + a)
            </text>
          </svg>
        </div>

        {/* Bottom Section - Golden Ratio & Matrix notation */}
        <div className="absolute top-[88%] right-[6%] opacity-[0.24] animate-float-gentle text-[#8A331E]">
          <svg width="260" height="130" viewBox="0 0 260 130" fill="none">
            <path
              d="M 20 95 A 75 75 0 0 1 95 20"
              stroke="#8A331E"
              strokeWidth="2.0"
              fill="none"
            />
            <text x="115" y="44" fontFamily="'Playfair Display', serif" fontSize="19" fontStyle="italic" fontWeight="700" fill="#8A331E">
              φ = (1 + √5)/2
            </text>
            <text x="115" y="80" fontFamily="'Playfair Display', serif" fontSize="17" fontWeight="700" fill="#E86C35">
              ∑ n = n(n+1)/2
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
};

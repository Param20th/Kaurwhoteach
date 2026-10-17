import React from "react";
import { ArrowRight, BookMarked, Sparkles } from "lucide-react";

interface Track {
  grade: string;
  focus: string;
  curriculum: string;
  topics: string[];
}

const TRACKS: Track[] = [
  {
    grade: "Classes 6–8",
    focus: "Foundations & Algebraic Reasoning",
    curriculum: "CBSE · ICSE · State · Middle School",
    topics: ["Fractions & Decimals", "Linear Equations", "Spatial Geometry", "Ratio & Proportion"],
  },
  {
    grade: "Classes 9–10",
    focus: "Board Exam Mastery & Rigor",
    curriculum: "CBSE · ICSE · Grade 10 Boards",
    topics: ["Quadratic Equations", "Trigonometric Proofs", "Coordinate Geometry", "Circles & Theorems"],
  },
  {
    grade: "Classes 11–12",
    focus: "Senior Mathematics & Calculus",
    curriculum: "Senior Secondary · CBSE · ISC",
    topics: ["Limits & Derivatives", "Integral Calculus", "3D Vectors & Matrices", "Probability Models"],
  },
  {
    grade: "Canadian & AP Track",
    focus: "North American Standards",
    curriculum: "Ontario / BC / Alberta · AP · IB",
    topics: ["Functions (MCR3U/MHF4U)", "Calculus & Vectors (MCV4U)", "AP Calculus AB/BC", "Trigonometric Models"],
  },
];

export const CurriculumTracksStrip: React.FC = () => {
  return (
    <div id="curriculum-tracks" className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 mt-2 mb-16 scroll-mt-24">
      <div className="p-6 sm:p-8 rounded-3xl border border-[#D7B58D]/45 bg-[#FAF7F2]/90 backdrop-blur-md shadow-xl shadow-[#30251F]/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#D7B58D]/30">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A3472F] mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#E86C35]" />
              <span>Specialized Grade Pathways</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-medium text-[#30251F]">
              Tailored Instruction for Every Academic Stage
            </h3>
          </div>
          <a
            href="#features"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#A3472F] hover:text-[#E86C35] transition-colors"
          >
            <span>Explore All 6 Teaching Features</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRACKS.map((t, idx) => (
            <div
              key={idx}
              className="group p-5 rounded-2xl border border-[#D7B58D]/35 bg-white/70 hover:bg-white hover:border-[#A3472F]/50 transition-all duration-300 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-sm font-bold text-[#A3472F]">
                  {t.grade}
                </span>
                <BookMarked className="w-4 h-4 text-[#D7B58D] group-hover:text-[#E86C35] transition-colors" />
              </div>
              <h4 className="text-sm font-semibold text-[#30251F] mb-1">
                {t.focus}
              </h4>
              <p className="text-[11px] font-medium text-[#776A60] mb-3">
                {t.curriculum}
              </p>
              <ul className="space-y-1.5 border-t border-[#D7B58D]/25 pt-3">
                {t.topics.map((tp, i) => (
                  <li key={i} className="text-xs text-[#30251F]/80 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#E86C35]" />
                    <span>{tp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React from "react";
import { teacherProfile } from "../data/siteContent";
import { AnimatedTeacher } from "./AnimatedTeacher";
import { StatsRow } from "./StatsRow";
import { Award, GraduationCap, CheckCircle2 } from "lucide-react";

export const TeacherSection: React.FC = () => {
  return (
    <section id="about" className="relative z-10 py-20 px-6 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3472F] mb-3">
          <GraduationCap className="w-4 h-4 text-[#E86C35]" />
          <span>Academic Pedagogy & Mentorship</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#30251F] leading-tight mb-4">
          Great Teaching Changes Everything.
        </h2>
        <p className="font-sans text-base sm:text-lg text-[#776A60] leading-relaxed">
          A thoughtful approach to understanding mathematics, not just memorizing formulas.
        </p>
      </div>

      {/* Two-Column Teacher Profile & Vector Illustration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Vector Illustration */}
        <div className="lg:col-span-5 flex justify-center">
          <AnimatedTeacher />
        </div>

        {/* Right Column: Credentials & Teaching Philosophy */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-5 h-5 text-[#E86C35]" />
              <span className="text-sm font-semibold uppercase tracking-wider text-[#A3472F]">
                Verified Credentials & Honors
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251F] mb-4">
              Pedagogy Rooted in Pure Reasoning
            </h3>
            <p className="text-base text-[#30251F]/85 leading-relaxed mb-6 font-sans">
              {teacherProfile.philosophy}
            </p>
          </div>

          {/* Credentials List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {teacherProfile.qualifications.map((q, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-[#D7B58D]/40 bg-[#FAF7F2]/60 hover:border-[#A3472F]/50 transition-colors"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-[#E86C35] mt-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-[#30251F] leading-snug">
                      {q.title}
                    </h4>
                    <p className="text-xs text-[#776A60] mt-1 leading-normal">
                      {q.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Key Emphasis Pillars */}
          <div className="border-t border-[#D7B58D]/30 pt-6">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#776A60] mb-3">
              Core Pedagogical Commitments
            </h4>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#30251F]">
              {teacherProfile.corePillars.map((pillar, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#A3472F] shrink-0" />
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Row */}
      <StatsRow />
    </section>
  );
};

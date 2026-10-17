import React from "react";
import { testimonialsList } from "../data/siteContent";
import { Quote, Sparkles, TrendingUp, Award } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="results" className="relative z-10 py-20 px-6 sm:px-8 max-w-7xl mx-auto scroll-mt-24">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3472F] mb-3">
          <Sparkles className="w-4 h-4 text-[#E86C35]" />
          <span>Proven Academic Transformation</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#30251F] leading-tight mb-4">
          Real Stories. Real Mathematical Growth.
        </h2>
        <p className="font-sans text-base sm:text-lg text-[#776A60] leading-relaxed">
          From overcoming fear of algebra to achieving top percentiles in board and international examinations.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {testimonialsList.map((t) => (
          <div
            key={t.id}
            className="group relative flex flex-col justify-between p-8 rounded-3xl border border-[#D7B58D]/45 bg-[#FAF7F2]/90 hover:bg-white hover:border-[#A3472F]/50 hover:shadow-xl hover:shadow-[#A3472F]/5 transition-all duration-300"
          >
            <div>
              {/* Top Row: Quote Icon & Grade Badge */}
              <div className="flex items-center justify-between mb-5">
                <div className="w-10 h-10 rounded-2xl bg-white border border-[#D7B58D]/50 flex items-center justify-center text-[#A3472F] group-hover:bg-[#A3472F] group-hover:text-white transition-colors">
                  <Quote className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#D7B58D]/20 text-[#8A331E]">
                  {t.gradeBoard}
                </span>
              </div>

              {/* Verified Result Badge */}
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E86C35] mb-4 bg-orange-50/80 px-3 py-1.5 rounded-xl border border-orange-200/60">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{t.result}</span>
              </div>

              {/* Student Quote */}
              <p className="text-sm sm:text-base text-[#30251F]/90 leading-relaxed font-sans italic mb-6">
                "{t.quote}"
              </p>
            </div>

            {/* Author & Parent Note */}
            <div className="pt-4 border-t border-[#D7B58D]/30">
              <div className="font-display text-base font-semibold text-[#30251F]">
                {t.studentName}
              </div>
              {t.parentNote && (
                <div className="text-xs text-[#776A60] mt-1.5 leading-snug font-sans">
                  {t.parentNote}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Verified Achievement Banner */}
      <div className="mt-10 p-6 rounded-2xl border border-[#D7B58D]/40 bg-white/60 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#A3472F]/10 text-[#A3472F] flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#30251F]">
              100% Track Record of Grade Improvements
            </div>
            <div className="text-xs text-[#776A60]">
              Every enrolled student demonstrates measurable growth within the first 6 weeks of tuition.
            </div>
          </div>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#A3472F] hover:text-[#E86C35] transition-colors whitespace-nowrap"
        >
          <span>Join Successful Students →</span>
        </a>
      </div>
    </section>
  );
};

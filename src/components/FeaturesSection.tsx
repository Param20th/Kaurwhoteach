import React from "react";
import { featuresList } from "../data/siteContent";
import {
  Compass,
  Clock,
  Video,
  MessageCircleQuestion,
  BrainCircuit,
  UserCheck,
  LucideIcon,
  ArrowRight,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Compass,
  Clock,
  Video,
  MessageCircleCheck: MessageCircleQuestion,
  BrainCircuit,
  UserCheck,
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="relative z-10 py-24 px-6 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3472F] mb-3">
          <Compass className="w-4 h-4 text-[#E86C35]" />
          <span>Curriculum & Learning Structure</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#30251F] leading-tight mb-4">
          Everything You Need to Excel in Mathematics.
        </h2>
        <p className="font-sans text-base sm:text-lg text-[#776A60] leading-relaxed">
          Focused mathematics instruction, tailored to your schedule, learning pace, and academic goals.
        </p>
        <div className="mt-3 text-xs font-medium text-[#A3472F]">
          Specialized strictly for Classes 6 to 12 · No diluted multi-subject batches
        </div>
      </div>

      {/* 6 Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {featuresList.map((item) => {
          const IconComponent = ICON_MAP[item.iconName] || Compass;
          return (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between p-8 rounded-2xl border border-[#D7B58D]/45 bg-[#FAF7F2]/80 hover:bg-white hover:border-[#A3472F]/50 hover:shadow-xl hover:shadow-[#A3472F]/5 transition-all duration-300"
            >
              <div>
                {/* Header: Editorial numbering & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-xs font-semibold tracking-wider text-[#D7B58D] group-hover:text-[#A3472F] transition-colors">
                    {item.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#D7B58D]/50 flex items-center justify-center text-[#A3472F] group-hover:bg-[#A3472F] group-hover:text-[#FAF7F2] group-hover:border-[#A3472F] transition-all duration-300">
                    <IconComponent className="w-5 h-5 stroke-[1.8]" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-medium text-[#30251F] mb-3 group-hover:text-[#A3472F] transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#776A60] leading-relaxed font-sans mb-6">
                  {item.description}
                </p>
              </div>

              {/* Card Footer: Highlight badge */}
              <div className="pt-4 border-t border-[#D7B58D]/25 flex items-center justify-between text-xs">
                <span className="font-medium text-[#A3472F] group-hover:text-[#E86C35] transition-colors">
                  {item.highlight}
                </span>
                <ArrowRight className="w-4 h-4 text-[#D7B58D] group-hover:text-[#E86C35] group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

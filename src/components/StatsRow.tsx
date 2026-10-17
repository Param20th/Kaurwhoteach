import React from "react";
import { teacherStats } from "../data/siteContent";

export const StatsRow: React.FC = () => {
  return (
    <div className="w-full border-y border-[#D7B58D]/40 py-8 my-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#D7B58D]/40">
        {teacherStats.map((stat, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center text-center px-4 md:px-8 ${
              idx !== 0 ? "pt-6 md:pt-0" : ""
            }`}
          >
            <span className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#A3472F] tabular-nums mb-2">
              {stat.value}
            </span>
            <span className="text-base sm:text-lg font-semibold text-[#30251F] tracking-tight mb-1">
              {stat.label}
            </span>
            <span className="text-xs sm:text-sm text-[#776A60] max-w-[240px] leading-relaxed">
              {stat.sublabel}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

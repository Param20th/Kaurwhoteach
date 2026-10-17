import React, { useState } from "react";
import { faqList, siteConfig } from "../data/siteContent";
import { HelpCircle, ChevronDown, MessageSquare, ArrowRight } from "lucide-react";

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const whatsAppUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Ms. Kaur, I have a specific question about your mathematics tuition classes."
  )}`;

  return (
    <section id="faq" className="relative z-10 py-20 px-6 sm:px-8 max-w-5xl mx-auto scroll-mt-24">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3472F] mb-3">
          <HelpCircle className="w-4 h-4 text-[#E86C35]" />
          <span>Parent & Student Inquiries</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#30251F] leading-tight mb-4">
          Frequently Asked Questions
        </h2>
        <p className="font-sans text-base text-[#776A60] leading-relaxed">
          Clear answers about schedules, class sizes, curriculum compatibility, and the teaching process.
        </p>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {faqList.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? "bg-white border-[#A3472F]/60 shadow-lg shadow-[#A3472F]/5"
                  : "bg-[#FAF7F2]/80 border-[#D7B58D]/40 hover:bg-white hover:border-[#D7B58D]"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                aria-expanded={isOpen}
              >
                <span className="font-display text-base sm:text-lg font-medium text-[#30251F]">
                  {item.question}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen
                      ? "bg-[#A3472F] text-white rotate-180"
                      : "bg-[#FAF7F2] text-[#776A60] border border-[#D7B58D]/40"
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#776A60] leading-relaxed font-sans border-t border-[#D7B58D]/20 animate-in fade-in duration-200">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Direct Help Card */}
      <div className="mt-12 p-6 sm:p-8 rounded-3xl border border-[#D7B58D]/40 bg-white/70 backdrop-blur-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h4 className="font-display text-lg sm:text-xl font-medium text-[#30251F] mb-1">
            Have a question about your child's specific syllabus?
          </h4>
          <p className="text-xs sm:text-sm text-[#776A60]">
            Speak directly with Ms. Kaur to discuss academic assessment and custom schedule options.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-emerald-600 bg-emerald-50 text-emerald-800 text-xs sm:text-sm font-semibold hover:bg-emerald-100 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#A3472F] text-white text-xs sm:text-sm font-semibold hover:bg-[#E86C35] transition-colors"
          >
            <span>Send Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

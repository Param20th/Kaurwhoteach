import React from "react";
import { ArrowRight, BookOpen, CheckCircle2, Sparkles, MessageSquare, PhoneCall, ShieldCheck } from "lucide-react";
import { siteConfig } from "../data/siteContent";

/**
 * HeroSection
 * Refined editorial layout without the sculpture.
 * Features prominent Enquiry & Contact buttons that open WhatsApp directly
 * via phone number: +91 6398100010.
 */
export const HeroSection: React.FC = () => {
  const whatsappNumber = siteConfig.whatsappNumber; // 916398100010
  const whatsappDisplay = siteConfig.whatsappDisplay; // +91 6398100010

  const enquiryWhatsAppUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Ms. Kaur, I would like to make an enquiry regarding live online mathematics tuition for Classes 6–12."
  )}`;

  const contactWhatsAppUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Ms. Kaur, I am contacting you directly regarding mathematics tuition classes (+91 6398100010)."
  )}`;

  return (
    <section
      id="hero"
      className="relative z-10 pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 flex flex-col items-center text-center">
        
        {/* 1. Refined Eyebrow / Kicker */}
        <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-widest uppercase text-[#A3472F] mb-6">
          <span className="w-8 h-px bg-[#A3472F]/60" />
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#E86C35]" />
            Live Online Mathematics · Classes 6 to 12
          </span>
          <span className="w-8 h-px bg-[#A3472F]/60" />
        </div>

        {/* 2. Grand Centered Editorial Headline */}
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-[#30251F] leading-[1.05] text-balance max-w-4xl mb-6">
          Mathematics, <br />
          <span className="italic font-normal text-[#A3472F]">
            Made Beautifully Simple.
          </span>
        </h1>

        {/* 3. Supporting Editorial Statement */}
        <p className="font-sans text-base sm:text-lg md:text-xl text-[#776A60] leading-relaxed max-w-2xl text-pretty mb-10">
          Build genuine conceptual mastery, develop analytical reasoning, and achieve academic distinction — with personalized guidance for Classes 6–12 across CBSE, ICSE, and Canadian curricula.
        </p>

        {/* 4. Primary WhatsApp Action Buttons (Enquiry & Contact) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 w-full max-w-xl mb-12">
          {/* Enquiry Button via WhatsApp (+91 6398100010) */}
          <a
            href={enquiryWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#E86C35] hover:bg-[#A3472F] text-[#FAF7F2] text-base font-semibold tracking-tight transition-all duration-300 shadow-xl shadow-[#E86C35]/25 hover:shadow-none hover:-translate-y-0.5 cursor-pointer group"
          >
            <MessageSquare className="w-5 h-5 text-white fill-white/20" />
            <span>Enquiry via WhatsApp</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          {/* Contact Button via WhatsApp (+91 6398100010) */}
          <a
            href={contactWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full border-2 border-[#A3472F] bg-white hover:bg-[#FAF7F2] text-[#A3472F] hover:text-[#8A331E] text-base font-semibold tracking-tight transition-all duration-200 cursor-pointer shadow-md shadow-[#A3472F]/10 hover:-translate-y-0.5"
          >
            <PhoneCall className="w-4 h-4 text-[#A3472F]" />
            <span>Contact: {whatsappDisplay}</span>
          </a>
        </div>

        {/* 5. Additional Secondary Exploration Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-[#776A60] mb-12">
          <a
            href="#curriculum-tracks"
            className="inline-flex items-center gap-1.5 hover:text-[#A3472F] transition-colors"
          >
            <BookOpen className="w-4 h-4 text-[#D7B58D]" />
            <span>View Grade Pathways (Classes 6–12)</span>
          </a>
          <span className="text-[#D7B58D]">·</span>
          <a
            href="#pedagogy-demo"
            className="inline-flex items-center gap-1.5 hover:text-[#A3472F] transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#E86C35]" />
            <span>Interactive Classroom Demo</span>
          </a>
          <span className="text-[#D7B58D]">·</span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 hover:text-[#A3472F] transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Online Form Option</span>
          </a>
        </div>

        {/* 6. Centered Trust Markers Row */}
        <div className="pt-8 border-t border-[#D7B58D]/35 w-full max-w-3xl flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-[#776A60]">
          <div className="flex items-center gap-1.5 font-medium text-[#30251F]">
            <CheckCircle2 className="w-4 h-4 text-[#A3472F] shrink-0" />
            <span>Classes 6–12 Specialized</span>
          </div>
          <span className="text-[#D7B58D] hidden sm:inline">·</span>
          <div className="flex items-center gap-1.5 font-medium text-[#30251F]">
            <CheckCircle2 className="w-4 h-4 text-[#A3472F] shrink-0" />
            <span>M.Sc. & B.Ed. Gold Medalist</span>
          </div>
          <span className="text-[#D7B58D] hidden sm:inline">·</span>
          <div className="flex items-center gap-1.5 font-medium text-[#30251F]">
            <CheckCircle2 className="w-4 h-4 text-[#A3472F] shrink-0" />
            <span>CBSE & Canadian Curriculum</span>
          </div>
          <span className="text-[#D7B58D] hidden sm:inline">·</span>
          <div className="flex items-center gap-1.5 font-medium text-[#30251F]">
            <CheckCircle2 className="w-4 h-4 text-[#A3472F] shrink-0" />
            <span>WhatsApp: {whatsappDisplay}</span>
          </div>
        </div>

      </div>
    </section>
  );
};

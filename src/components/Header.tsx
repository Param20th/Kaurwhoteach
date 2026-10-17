import React, { useState, useEffect } from "react";
import { siteConfig } from "../data/siteContent";
import { KaurwhoteachLogo } from "./KaurwhoteachLogo";
import { Menu, X } from "lucide-react";

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#D7B58D]/35 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between gap-6">
        {/* Zone 1: Circular Logo in corner & brand name */}
        <a
          href="#hero"
          className="flex items-center gap-3 group whitespace-nowrap shrink-0"
        >
          <KaurwhoteachLogo />
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#30251F] group-hover:text-[#A3472F] transition-colors">
            {siteConfig.brand}
          </span>
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-[#30251F]/80">
          <a
            href="#hero"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            Overview
          </a>
          <a
            href="#curriculum-tracks"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            Grade Tracks
          </a>
          <a
            href="#about"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            About Teacher
          </a>
          <a
            href="#pedagogy-demo"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            Pedagogy
          </a>
          <a
            href="#features"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            Features
          </a>
          <a
            href="#results"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            Results
          </a>
          <a
            href="#faq"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
          <a
            href="#contact"
            className="hover:text-[#A3472F] transition-colors whitespace-nowrap shrink-0"
          >
            Pricing & Contact
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              "Hello Ms. Kaur, I would like to book a free enquiry for live online mathematics tuition for Classes 6–12."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF7F2] bg-[#A3472F] hover:bg-[#E86C35] rounded-full transition-all duration-200 shadow-sm shadow-[#A3472F]/20 whitespace-nowrap shrink-0 cursor-pointer"
          >
            WhatsApp Enquiry
          </a>

          {/* Mobile menu toggle button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#30251F] hover:text-[#A3472F] focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-b border-[#D7B58D]/40 px-6 py-6 shadow-xl animate-in fade-in duration-200">
          <nav className="flex flex-col gap-3.5 text-sm font-semibold text-[#30251F]">
            <a
              href="#hero"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              Overview
            </a>
            <a
              href="#curriculum-tracks"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              Grade Pathways (Classes 6–12)
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              About Teacher (Gold Medalist)
            </a>
            <a
              href="#pedagogy-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              Interactive Classroom Proofs
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              What We Provide
            </a>
            <a
              href="#results"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              Student Results & Testimonials
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              Frequently Asked Questions
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-[#A3472F]"
            >
              Pricing & Contact
            </a>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                "Hello Ms. Kaur, I would like to book a free enquiry for live online mathematics tuition for Classes 6–12."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-3 text-center py-3.5 rounded-full bg-[#E86C35] text-white font-semibold text-sm shadow-md"
            >
              Enquire on WhatsApp (+91 6398100010)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

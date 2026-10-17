import React from "react";
import { siteConfig } from "../data/siteContent";
import { Mail, MessageSquare, ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[#D7B58D]/40 bg-[#FAF7F2]/80 backdrop-blur-sm pt-16 pb-12 text-[#30251F]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D7B58D]/30">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#30251F]">
              {siteConfig.brand}
            </span>
            <p className="font-sans text-sm text-[#776A60] mt-3 leading-relaxed max-w-sm">
              Personalized live online mathematics tuition for Classes 6 to 12. Cultivating deep conceptual reasoning, patient individual pacing, and academic excellence.
            </p>
            <div className="text-xs text-[#A3472F] font-semibold mt-4">
              Specialized exclusively in Mathematics
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A3472F] mb-4">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-[#776A60]">
              <li>
                <a href="#hero" className="hover:text-[#30251F] transition-colors">
                  Overview & Hero
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#30251F] transition-colors">
                  Teacher Credentials & Honors
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#30251F] transition-colors">
                  Curriculum (Classes 6–12)
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#30251F] transition-colors">
                  Pricing & Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A3472F] mb-4">
              Direct Contact
            </h4>
            <div className="flex flex-col gap-2.5 text-sm text-[#776A60]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#A3472F]" />
                <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-[#30251F]">
                  {siteConfig.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#30251F]"
                >
                  WhatsApp: {siteConfig.whatsappDisplay}
                </a>
              </div>
              <div className="text-xs text-[#776A60] mt-1">
                Interactive Live Sessions conducted via Zoom
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Scroll to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#776A60]">
          <div>
            © {new Date().getFullYear()} {siteConfig.brand}. All rights reserved.
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#30251F] hover:text-[#A3472F] transition-colors font-medium cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

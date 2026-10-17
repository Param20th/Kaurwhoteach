import React from "react";
import { siteConfig } from "../data/siteContent";
import { ContactForm } from "./ContactForm";
import { MessageSquare, Mail, HelpCircle, ArrowDown, Sparkles } from "lucide-react";

export const PricingContactSection: React.FC = () => {
  const whatsAppUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    "Hello Ms. Kaur, I would like to enquire about personalized mathematics tuition for Classes 6–12."
  )}`;

  const mailtoUrl = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
    "Tuition Enquiry — Mathematics Classes 6–12"
  )}&body=${encodeURIComponent(
    "Hello Ms. Kaur,\n\nI would like to enquire about personalized online mathematics tuition.\n\nStudent Grade/Class:\nCurriculum/Board:\nPreferred Timings:\n\nThank you."
  )}`;

  return (
    <section id="contact" className="relative z-10 py-24 px-6 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#A3472F] mb-3">
          <Sparkles className="w-4 h-4 text-[#E86C35]" />
          <span>Transparent Consultation & Enrollment</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#30251F] leading-tight mb-4">
          Your Journey to Mathematical Confidence Starts Here.
        </h2>
        <p className="font-sans text-base sm:text-lg text-[#776A60] leading-relaxed">
          Reach out directly to discuss your grade curriculum, learning goals, and schedule options.
        </p>
      </div>

      {/* Grid: Left Column (Pricing & Quick Actions) | Right Column (Detailed Form) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Minimalist Editorial Pricing Card & Direct Contact Channels */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Pricing Card */}
          <div className="p-8 rounded-2xl border border-[#A3472F]/30 bg-gradient-to-b from-[#FAF7F2] to-white shadow-lg shadow-[#A3472F]/5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#A3472F] mb-2">
              Tuition Structure
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251F] mb-1">
              Personalized Mathematics Tuition
            </h3>
            <p className="text-xs text-[#776A60] font-sans mb-6">
              Classes 6–12 · Live Online Sessions · Flexible Scheduling
            </p>

            <div className="py-5 border-y border-[#D7B58D]/35 my-4">
              <div className="text-xs text-[#776A60] uppercase tracking-wider mb-1">
                Fee Structure
              </div>
              <div className="font-display text-3xl sm:text-4xl font-medium text-[#A3472F]">
                Contact for Pricing
              </div>
              <p className="text-xs text-[#776A60] mt-2 leading-relaxed">
                Fees are tailored to the student’s grade level (Classes 6–12), chosen curriculum (CBSE, ICSE, Canadian, or State Board), and frequency of one-on-one sessions.
              </p>
            </div>

            <p className="text-sm text-[#30251F]/90 leading-relaxed font-sans mb-6">
              Get in touch to discuss your class, learning requirements, preferred schedule, and available tuition options.
            </p>

            <a
              href="#enquiry-form-anchor"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full bg-[#A3472F] hover:bg-[#E86C35] text-white text-sm font-semibold transition-all shadow-md shadow-[#A3472F]/20"
            >
              <span>Enquire About Fees</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Direct Contact Channels */}
          <div className="p-6 rounded-2xl border border-[#D7B58D]/40 bg-white/70 backdrop-blur-sm">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#776A60] mb-4">
              Direct Communication Channels
            </h4>
            <div className="flex flex-col gap-3">
              {/* WhatsApp */}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-3.5 rounded-xl border border-[#D7B58D]/40 hover:border-[#E86C35] hover:bg-[#FAF7F2] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#30251F]">Chat on WhatsApp</div>
                    <div className="text-xs font-semibold text-emerald-700">{siteConfig.whatsappDisplay} · Instant Reply</div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#E86C35] group-hover:translate-x-0.5 transition-transform">
                  Open Chat →
                </span>
              </a>

              {/* Email */}
              <a
                href={mailtoUrl}
                className="group flex items-center justify-between p-3.5 rounded-xl border border-[#D7B58D]/40 hover:border-[#A3472F] hover:bg-[#FAF7F2] transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#A3472F]/10 text-[#A3472F] flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#30251F]">Send an Email</div>
                    <div className="text-xs text-[#776A60]">{siteConfig.contactEmail}</div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#A3472F] group-hover:translate-x-0.5 transition-transform">
                  Compose →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: 12-Field Consultation Form */}
        <div id="enquiry-form-anchor" className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

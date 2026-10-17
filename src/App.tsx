import React from "react";
import { MathBackground } from "./components/MathBackground";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { CurriculumTracksStrip } from "./components/CurriculumTracksStrip";
import { TeacherSection } from "./components/TeacherSection";
import { InteractiveProofViewer } from "./components/InteractiveProofViewer";
import { FeaturesSection } from "./components/FeaturesSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FaqSection } from "./components/FaqSection";
import { PricingContactSection } from "./components/PricingContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#30251F] font-sans selection:bg-[#E86C35]/20 selection:text-[#A3472F] overflow-x-hidden">
      {/* 1. Continuous Global Mathematical Background (Clearly visible darker equations & graphs) */}
      <MathBackground />

      {/* 2. Primary Navigation Header */}
      <Header />

      {/* 3. Main Content Flow */}
      <main className="relative z-10 flex flex-col">
        {/* Section 1: Hero — Centerpiece with free-moving unboxed Pi sculpture & centered hero copy */}
        <HeroSection />

        {/* Grade Tracks Strip — Bridge between hero and pedagogy */}
        <CurriculumTracksStrip />

        {/* Section 2: About Teacher — Credentials, Gold Medal, Canadian proficiency, animated character & stats */}
        <TeacherSection />

        {/* Interactive Pedagogy Demonstration — How We Teach: Step-by-Step Proof Viewer */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full mb-12">
          <InteractiveProofViewer />
        </div>

        {/* Section 3: Features & What We Provide — Classes 6–12, Flexible times, Live Zoom, Doubt clearing */}
        <FeaturesSection />

        {/* Student & Parent Testimonials & Success Stories */}
        <TestimonialsSection />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Section 4: Pricing & Contact — 12-field Enquiry form & WhatsApp/Email direct channels */}
        <PricingContactSection />
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Floating Quick WhatsApp Consultation */}
      <FloatingWhatsApp />
    </div>
  );
}

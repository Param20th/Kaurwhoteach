import React, { useState } from "react";
import { submitInquiry, InquiryPayload } from "../lib/api";
import { siteConfig } from "../data/siteContent";
import { CheckCircle2, AlertCircle, Loader2, Send, MessageSquare } from "lucide-react";

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<InquiryPayload>({
    studentName: "",
    parentName: "",
    parentEmail: "",
    parentWhatsApp: "",
    studentClass: "Class 10",
    curriculum: "CBSE",
    preferredSchedule: "Weekday Evenings",
    preferredTimeSlot: "5:00 PM - 6:30 PM",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    learningRequirements: "",
    additionalMessage: "",
    consentGiven: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await submitInquiry(formData);
      setSuccess(result.message);
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const createWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hello Ms. Kaur, I have submitted a tuition enquiry for ${formData.studentName || "my child"} (${formData.studentClass}, ${formData.curriculum}). Looking forward to discussing tuition options.`
    );
    return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
  };

  if (success) {
    return (
      <div className="p-8 sm:p-10 rounded-2xl border border-[#A3472F]/30 bg-white shadow-xl shadow-[#A3472F]/5 text-center">
        <div className="w-16 h-16 rounded-full bg-[#A3472F]/10 text-[#A3472F] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h3 className="font-display text-2xl font-medium text-[#30251F] mb-3">
          Enquiry Received with Sincere Care
        </h3>
        <p className="text-sm sm:text-base text-[#776A60] max-w-md mx-auto leading-relaxed mb-6 font-sans">
          {success}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-[#D7B58D]/30">
          <a
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E86C35] text-white text-sm font-semibold hover:bg-[#A3472F] transition-all shadow-md shadow-[#E86C35]/25"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Notify Ms. Kaur via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(null);
              setFormData((prev) => ({
                ...prev,
                studentName: "",
                learningRequirements: "",
                additionalMessage: "",
                consentGiven: false,
              }));
            }}
            className="text-sm font-medium text-[#776A60] hover:text-[#30251F] transition-colors underline"
          >
            Submit Another Student Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-10 rounded-2xl border border-[#D7B58D]/50 bg-white/95 shadow-xl shadow-[#30251F]/5 backdrop-blur-sm"
    >
      <div className="mb-8">
        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#30251F] mb-2">
          Request Tuition Consultation
        </h3>
        <p className="text-xs sm:text-sm text-[#776A60] font-sans">
          Provide your details below to schedule an initial diagnostic discussion. Parents' contacts are protected with strict privacy.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-red-800 text-sm">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {/* 1. Student Full Name */}
        <div>
          <label htmlFor="studentName" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            1. Student Full Name <span className="text-[#E86C35]">*</span>
          </label>
          <input
            id="studentName"
            type="text"
            name="studentName"
            required
            value={formData.studentName}
            onChange={handleChange}
            placeholder="e.g. Aarav Sharma"
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 2. Parent / Guardian Name */}
        <div>
          <label htmlFor="parentName" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            2. Parent / Guardian Name <span className="text-[#E86C35]">*</span>
          </label>
          <input
            id="parentName"
            type="text"
            name="parentName"
            required
            value={formData.parentName}
            onChange={handleChange}
            placeholder="e.g. Priya Sharma"
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 3. Parent Email */}
        <div>
          <label htmlFor="parentEmail" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            3. Parent / Guardian Email <span className="text-[#E86C35]">*</span>
          </label>
          <input
            id="parentEmail"
            type="email"
            name="parentEmail"
            required
            value={formData.parentEmail}
            onChange={handleChange}
            placeholder="parent@example.com"
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 4. Parent WhatsApp Number */}
        <div>
          <label htmlFor="parentWhatsApp" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            4. Parent WhatsApp Number <span className="text-[#E86C35]">*</span>
          </label>
          <input
            id="parentWhatsApp"
            type="tel"
            name="parentWhatsApp"
            required
            value={formData.parentWhatsApp}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 5. Student's Class */}
        <div>
          <label htmlFor="studentClass" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            5. Student's Class <span className="text-[#E86C35]">*</span>
          </label>
          <select
            id="studentClass"
            name="studentClass"
            required
            value={formData.studentClass}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          >
            <option value="Class 6">Class 6 (Grade 6)</option>
            <option value="Class 7">Class 7 (Grade 7)</option>
            <option value="Class 8">Class 8 (Grade 8)</option>
            <option value="Class 9">Class 9 (Grade 9)</option>
            <option value="Class 10">Class 10 (Grade 10 Board Prep)</option>
            <option value="Class 11">Class 11 (Grade 11 Senior Math)</option>
            <option value="Class 12">Class 12 (Grade 12 Advanced / Calculus)</option>
          </select>
        </div>

        {/* 6. Curriculum / Board */}
        <div>
          <label htmlFor="curriculum" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            6. Curriculum / Board <span className="text-[#E86C35]">*</span>
          </label>
          <select
            id="curriculum"
            name="curriculum"
            required
            value={formData.curriculum}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          >
            <option value="CBSE">CBSE Board</option>
            <option value="ICSE">ICSE / ISC Board</option>
            <option value="State Board">State Board</option>
            <option value="Canadian">Canadian Curriculum (Ontario / BC / Alberta)</option>
            <option value="Other">Other / International Curriculum</option>
          </select>
        </div>

        {/* 7. Preferred Class Schedule */}
        <div>
          <label htmlFor="preferredSchedule" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            7. Preferred Schedule <span className="text-[#E86C35]">*</span>
          </label>
          <select
            id="preferredSchedule"
            name="preferredSchedule"
            required
            value={formData.preferredSchedule}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          >
            <option value="Weekday Evenings">Weekday Evenings (Mon – Thu)</option>
            <option value="Weekend Mornings">Weekend Mornings (Sat – Sun)</option>
            <option value="Flexible / Alternate Days">Flexible / Alternate Days</option>
          </select>
        </div>

        {/* 8. Preferred Time Slot */}
        <div>
          <label htmlFor="preferredTimeSlot" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            8. Preferred Time Slot <span className="text-[#E86C35]">*</span>
          </label>
          <input
            id="preferredTimeSlot"
            type="text"
            name="preferredTimeSlot"
            required
            value={formData.preferredTimeSlot}
            onChange={handleChange}
            placeholder="e.g. 5:00 PM – 6:30 PM"
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 9. Time Zone */}
        <div className="sm:col-span-2">
          <label htmlFor="timeZone" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            9. Your Time Zone <span className="text-[#E86C35]">*</span>
          </label>
          <input
            id="timeZone"
            type="text"
            name="timeZone"
            required
            value={formData.timeZone}
            onChange={handleChange}
            placeholder="e.g. America/Toronto, Asia/Kolkata, Europe/London"
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 10. Learning Requirements / Areas of Difficulty */}
        <div className="sm:col-span-2">
          <label htmlFor="learningRequirements" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            10. Specific Learning Goals or Areas of Difficulty <span className="text-[#776A60] lowercase">(optional)</span>
          </label>
          <textarea
            id="learningRequirements"
            name="learningRequirements"
            rows={2}
            value={formData.learningRequirements}
            onChange={handleChange}
            placeholder="e.g. Algebra proofs, Trigonometry confidence, Grade 10 Board exam preparation..."
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 11. Additional Message */}
        <div className="sm:col-span-2">
          <label htmlFor="additionalMessage" className="block text-xs font-semibold text-[#30251F] uppercase tracking-wider mb-2">
            11. Additional Note for Ms. Kaur <span className="text-[#776A60] lowercase">(optional)</span>
          </label>
          <textarea
            id="additionalMessage"
            name="additionalMessage"
            rows={2}
            value={formData.additionalMessage}
            onChange={handleChange}
            placeholder="Any specific questions regarding class structure, pacing, or timings..."
            className="w-full px-4 py-3 rounded-xl border border-[#D7B58D]/60 bg-[#FAF7F2]/40 text-[#30251F] text-sm focus:outline-none focus:ring-2 focus:ring-[#A3472F] focus:border-transparent transition-all"
          />
        </div>

        {/* 12. Consent Checkbox */}
        <div className="sm:col-span-2 pt-2">
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              name="consentGiven"
              required
              checked={formData.consentGiven}
              onChange={handleChange}
              className="mt-1 w-4 h-4 rounded text-[#A3472F] focus:ring-[#A3472F] border-[#D7B58D] cursor-pointer"
            />
            <span className="text-xs text-[#30251F]/80 leading-relaxed font-sans">
              <strong>12. Consent Authorization:</strong> I agree and authorize Kaurwhoteach to contact me via Email and WhatsApp strictly regarding this mathematics tuition enquiry. We never share student information with third parties. <span className="text-[#E86C35]">*</span>
            </span>
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-8 pt-6 border-t border-[#D7B58D]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-[#776A60]">
          Classes 6–12 Live Online · Flexible Scheduling · Canadian Math Expertise
        </div>
        <button
          type="submit"
          disabled={loading || !formData.consentGiven}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#E86C35] hover:bg-[#A3472F] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold tracking-wide transition-all shadow-md shadow-[#E86C35]/25 hover:shadow-none"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verifying & Submitting...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Tuition Enquiry</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

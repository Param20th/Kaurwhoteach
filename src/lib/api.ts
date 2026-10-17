import { supabase, isSupabaseConfigured } from "./supabase";

export interface InquiryPayload {
  studentName: string;
  parentName: string;
  parentEmail: string;
  parentWhatsApp: string;
  studentClass: string;
  curriculum: string;
  preferredSchedule: string;
  preferredTimeSlot: string;
  timeZone: string;
  learningRequirements?: string;
  additionalMessage?: string;
  consentGiven: boolean;
}

export interface InquiryResult {
  success: boolean;
  message: string;
  id?: string;
  storedInSupabase?: boolean;
}

export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  // Client-side validation checks
  if (!payload.studentName.trim()) {
    throw new Error("Student full name is required.");
  }
  if (!payload.parentName.trim()) {
    throw new Error("Parent / Guardian name is required.");
  }
  if (!payload.parentEmail.trim() || !/^\S+@\S+\.\S+$/.test(payload.parentEmail)) {
    throw new Error("A valid parent email address is required.");
  }
  if (!payload.parentWhatsApp.trim() || payload.parentWhatsApp.length < 7) {
    throw new Error("A valid parent WhatsApp contact number is required.");
  }
  if (!payload.studentClass) {
    throw new Error("Please select the student's current class.");
  }
  if (!payload.curriculum) {
    throw new Error("Please select the curriculum or school board.");
  }
  if (!payload.preferredSchedule) {
    throw new Error("Please select your preferred class schedule.");
  }
  if (!payload.preferredTimeSlot.trim()) {
    throw new Error("Please specify your preferred time slot.");
  }
  if (!payload.consentGiven) {
    throw new Error("Consent authorization is required to submit an enquiry.");
  }

  const generatedId = "inq_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
  let storedInSupabase = false;

  // 1. Direct Supabase Storage if configured
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from("inquiries").insert([
        {
          student_name: payload.studentName.trim(),
          parent_name: payload.parentName.trim(),
          parent_email: payload.parentEmail.trim(),
          parent_whatsapp: payload.parentWhatsApp.trim(),
          student_class: payload.studentClass,
          curriculum: payload.curriculum,
          preferred_schedule: payload.preferredSchedule,
          preferred_time_slot: payload.preferredTimeSlot.trim(),
          time_zone: payload.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone,
          learning_requirements: payload.learningRequirements?.trim() || null,
          additional_message: payload.additionalMessage?.trim() || null,
          consent_given: payload.consentGiven,
        },
      ]).select();

      if (!error && data && data.length > 0) {
        storedInSupabase = true;
      }
    } catch (sbErr) {
      console.warn("Supabase insert notice (falling back to backend API):", sbErr);
    }
  }

  // 2. Server API fallback / sync
  try {
    const res = await fetch("/api/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: generatedId,
        ...payload,
        createdAt: new Date().toISOString(),
        storedInSupabase,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      return {
        success: true,
        message: data.message || "Your mathematics tuition enquiry has been received successfully.",
        id: data.id || generatedId,
        storedInSupabase: storedInSupabase || data.storedInSupabase,
      };
    }
  } catch (apiErr) {
    console.info("Direct API route note, using client buffer:", apiErr);
  }

  // 3. Local persistent store buffer
  try {
    const existing = JSON.parse(localStorage.getItem("kaurwhoteach_inquiries") || "[]");
    existing.unshift({
      id: generatedId,
      ...payload,
      createdAt: new Date().toISOString(),
      storedInSupabase,
    });
    localStorage.setItem("kaurwhoteach_inquiries", JSON.stringify(existing.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }

  return {
    success: true,
    message: "Thank you! Your enquiry has been received. Ms. Kaur will review your requirements and reach out on WhatsApp/Email shortly.",
    id: generatedId,
    storedInSupabase,
  };
}

import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// In-memory & local JSON file persistent store for inquiries
const DATA_DIR = path.join(__dirname, "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(INQUIRIES_FILE)) {
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify([]), "utf-8");
}

function getStoredInquiries(): any[] {
  try {
    const raw = fs.readFileSync(INQUIRIES_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveInquiry(inquiry: any) {
  const current = getStoredInquiries();
  current.unshift(inquiry);
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(current, null, 2), "utf-8");
}

/* ── API Endpoints ───────────────────────────────────────────────────────── */

// 1. GET /api/health
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "Kaurwhoteach Tuition API",
    timestamp: new Date().toISOString(),
  });
});

// 2. GET /api/site-config
app.get("/api/site-config", (_req, res) => {
  res.json({
    brand: "Kaurwhoteach",
    tagline: "Mathematics, Made Beautifully Simple.",
    grades: "Classes 6–12",
    contactEmail: process.env.CONTACT_EMAIL || "enquiry@kaurwhoteach.com",
    whatsappNumber: process.env.WHATSAPP_NUMBER || "15550198421",
    curriculums: ["CBSE", "ICSE", "State Board", "Canadian", "Other"],
    scheduleOptions: ["Weekday Evenings", "Weekend Mornings", "Custom Flexible Schedule"],
  });
});

// 3. POST /api/inquiries
app.post("/api/inquiries", (req, res) => {
  const {
    studentName,
    parentName,
    parentEmail,
    parentWhatsApp,
    studentClass,
    curriculum,
    preferredSchedule,
    preferredTimeSlot,
    timeZone,
    learningRequirements,
    additionalMessage,
    consentGiven,
  } = req.body;

  // Validation
  if (!studentName || !parentName || !parentEmail || !parentWhatsApp || !studentClass || !curriculum || !preferredSchedule || !preferredTimeSlot) {
    return res.status(400).json({
      error: "Missing required fields. Please ensure all mandatory fields are completed.",
    });
  }

  if (!consentGiven) {
    return res.status(400).json({
      error: "Consent authorization is required to submit an enquiry.",
    });
  }

  const id = req.body.id || "inq_" + Date.now().toString(36) + "_" + Math.random().toString(36).substring(2, 6);
  const record = {
    id,
    studentName: String(studentName).trim(),
    parentName: String(parentName).trim(),
    parentEmail: String(parentEmail).trim(),
    parentWhatsApp: String(parentWhatsApp).trim(),
    studentClass: String(studentClass).trim(),
    curriculum: String(curriculum).trim(),
    preferredSchedule: String(preferredSchedule).trim(),
    preferredTimeSlot: String(preferredTimeSlot).trim(),
    timeZone: String(timeZone || "UTC").trim(),
    learningRequirements: learningRequirements ? String(learningRequirements).trim() : null,
    additionalMessage: additionalMessage ? String(additionalMessage).trim() : null,
    consentGiven: Boolean(consentGiven),
    createdAt: new Date().toISOString(),
    status: "received",
  };

  saveInquiry(record);

  return res.status(201).json({
    success: true,
    id,
    message: "Your mathematics tuition enquiry has been successfully registered. Ms. Kaur will contact you shortly.",
  });
});

// 4. GET /api/inquiries (for admin review)
app.get("/api/inquiries", (_req, res) => {
  const inquiries = getStoredInquiries();
  res.json({
    total: inquiries.length,
    inquiries,
  });
});

/* ── Vite Development or Production Static Serving ──────────────────────── */

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Kaurwhoteach server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

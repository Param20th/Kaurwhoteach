import os
import uuid
import sqlite3
from datetime import datetime
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from .schemas.inquiry import InquiryCreate, InquiryResponse

app = FastAPI(
    title="Kaurwhoteach Tuition API",
    description="Backend API for Kaurwhoteach Premium Mathematics Tuition Platform",
    version="1.0.0"
)

# CORS Configuration
origins = [
    "http://localhost:3000",
    "http://localhost:5173",
    os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

# SQLite Database initialization
DB_PATH = os.path.join(os.path.dirname(__file__), "inquiries.db")

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS inquiries (
            id TEXT PRIMARY KEY,
            student_name TEXT NOT NULL,
            parent_name TEXT NOT NULL,
            parent_email TEXT NOT NULL,
            parent_whatsapp TEXT NOT NULL,
            student_class TEXT NOT NULL,
            curriculum TEXT NOT NULL,
            preferred_schedule TEXT NOT NULL,
            preferred_time_slot TEXT NOT NULL,
            time_zone TEXT NOT NULL,
            learning_requirements TEXT,
            additional_message TEXT,
            consent_given INTEGER NOT NULL,
            created_at TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

init_db()

@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "Kaurwhoteach Tuition API",
        "timestamp": datetime.utcnow().isoformat()
    }

@app.get("/api/site-config")
def get_site_config():
    return {
        "brand": "Kaurwhoteach",
        "tagline": "Mathematics, Made Beautifully Simple.",
        "grades": "Classes 6–12",
        "contactEmail": os.getenv("CONTACT_EMAIL", "enquiry@kaurwhoteach.com"),
        "whatsappNumber": os.getenv("WHATSAPP_NUMBER", "15550198421"),
        "curriculums": ["CBSE", "ICSE", "State Board", "Canadian", "Other"],
        "scheduleOptions": ["Weekday Evenings", "Weekend Mornings", "Custom Flexible Schedule"],
    }

@app.post("/api/inquiries", response_model=InquiryResponse, status_code=status.HTTP_201_CREATED)
def create_inquiry(inquiry: InquiryCreate):
    if not inquiry.consent_given:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Consent authorization is required to submit an enquiry."
        )

    inquiry_id = f"inq_{uuid.uuid4().hex[:12]}"
    created_at_str = datetime.utcnow().isoformat()

    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO inquiries (
            id, student_name, parent_name, parent_email, parent_whatsapp,
            student_class, curriculum, preferred_schedule, preferred_time_slot,
            time_zone, learning_requirements, additional_message, consent_given, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        inquiry_id,
        inquiry.student_name,
        inquiry.parent_name,
        inquiry.parent_email,
        inquiry.parent_whatsapp,
        inquiry.student_class,
        inquiry.curriculum,
        inquiry.preferred_schedule,
        inquiry.preferred_time_slot,
        inquiry.time_zone,
        inquiry.learning_requirements,
        inquiry.additional_message,
        1 if inquiry.consent_given else 0,
        created_at_str
    ))
    conn.commit()
    conn.close()

    return InquiryResponse(
        id=inquiry_id,
        student_name=inquiry.student_name,
        parent_name=inquiry.parent_name,
        student_class=inquiry.student_class,
        curriculum=inquiry.curriculum,
        created_at=datetime.fromisoformat(created_at_str),
        message="Thank you! Your enquiry has been received. Ms. Kaur will contact you shortly."
    )

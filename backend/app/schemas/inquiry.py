from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime

class InquiryCreate(BaseModel):
    student_name: str = Field(..., min_length=2, max_length=100)
    parent_name: str = Field(..., min_length=2, max_length=100)
    parent_email: EmailStr
    parent_whatsapp: str = Field(..., min_length=7, max_length=25)
    student_class: str = Field(..., pattern="^Class (6|7|8|9|10|11|12)$")
    curriculum: str = Field(..., min_length=2, max_length=50)
    preferred_schedule: str = Field(..., min_length=3, max_length=100)
    preferred_time_slot: str = Field(..., min_length=2, max_length=100)
    time_zone: str = Field(..., min_length=2, max_length=100)
    learning_requirements: Optional[str] = Field(None, max_length=1000)
    additional_message: Optional[str] = Field(None, max_length=1000)
    consent_given: bool = Field(..., description="Consent authorizing contact")

class InquiryResponse(BaseModel):
    id: str
    student_name: str
    parent_name: str
    student_class: str
    curriculum: str
    created_at: datetime
    message: str = "Enquiry received successfully."

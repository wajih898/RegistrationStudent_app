"""Step 4b: what the API accepts (input) and returns (output)."""
import re
from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class StudentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str
    course: str = Field(min_length=2, max_length=100)

    @field_validator("phone")
    @classmethod
    def check_phone(cls, v: str) -> str:
        if not re.fullmatch(r"[0-9+\- ]{7,20}", v):
            raise ValueError("use 7-20 digits, e.g. 0300-1234567")
        return v


class StudentOut(StudentCreate):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)  # read data from SQLAlchemy objects

from typing import Literal
from pydantic import BaseModel, EmailStr, Field


class SignUpRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)


class SignInRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_email: str


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    messages: list[ChatMessage]


class NDAFields(BaseModel):
    purpose: str | None = None
    effectiveDate: str | None = None
    mndaTermType: Literal["expires", "until_terminated"] | None = None
    mndaTermYears: str | None = None
    confidentialityType: Literal["years", "perpetuity"] | None = None
    confidentialityYears: str | None = None
    governingLaw: str | None = None
    jurisdiction: str | None = None
    modifications: str | None = None
    party1Company: str | None = None
    party1Name: str | None = None
    party1Title: str | None = None
    party1Address: str | None = None
    party2Company: str | None = None
    party2Name: str | None = None
    party2Title: str | None = None
    party2Address: str | None = None


class ChatResponse(BaseModel):
    reply: str
    fields: NDAFields

"""Small FastAPI layer between the browser and Supabase."""

import logging
import os
from datetime import datetime
from typing import Literal
from uuid import UUID

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
from supabase import Client, create_client

load_dotenv()
logger = logging.getLogger(__name__)

app = FastAPI(title="Case Notes API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_ORIGIN", "http://localhost:3000")],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type"],
)

NoteStatus = Literal["new", "investigating", "solved"]


class NoteCreate(BaseModel):
    title: str
    description: str = ""
    status: NoteStatus = "new"

    @field_validator("title")
    @classmethod
    def title_must_have_text(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Title cannot be blank")
        return value


class NoteUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    status: NoteStatus | None = None

    @field_validator("title")
    @classmethod
    def title_must_have_text(cls, value: str | None) -> str:
        if value is None or not value.strip():
            raise ValueError("Title cannot be blank")
        return value.strip()


class Note(BaseModel):
    id: UUID
    title: str
    description: str
    status: NoteStatus
    created_at: datetime


def database() -> Client:
    url = os.getenv("SUPABASE_URL")
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    if not url or not key:
        raise HTTPException(status_code=503, detail="Supabase is not configured on the API server")
    return create_client(url, key)


def database_error(exc: Exception) -> HTTPException:
    logger.exception("Supabase request failed: %s", exc)
    return HTTPException(status_code=503, detail="Database request failed. Check the API configuration and notes table.")


@app.get("/health")
def health():
    return {"status": "ok", "database_configured": bool(os.getenv("SUPABASE_URL") and os.getenv("SUPABASE_SERVICE_ROLE_KEY"))}


@app.get("/notes", response_model=list[Note])
def list_notes(status: NoteStatus | None = None):
    try:
        query = database().table("notes").select("*").order("created_at", desc=True)
        if status is not None:
            query = query.eq("status", status)
        return query.execute().data
    except HTTPException:
        raise
    except Exception as exc:
        raise database_error(exc) from exc


@app.post("/notes", response_model=Note, status_code=status.HTTP_201_CREATED)
def create_note(note: NoteCreate):
    try:
        rows = database().table("notes").insert(note.model_dump()).execute().data
        return rows[0]
    except HTTPException:
        raise
    except Exception as exc:
        raise database_error(exc) from exc


@app.patch("/notes/{note_id}", response_model=Note)
def update_note(note_id: UUID, changes: NoteUpdate):
    values = changes.model_dump(exclude_unset=True)
    if not values or any(value is None for value in values.values()):
        raise HTTPException(status_code=422, detail="Provide at least one valid field to update")
    try:
        rows = database().table("notes").update(values).eq("id", str(note_id)).select("*").execute().data
        if not rows:
            raise HTTPException(status_code=404, detail="Note not found")
        return rows[0]
    except HTTPException:
        raise
    except Exception as exc:
        raise database_error(exc) from exc


@app.delete("/notes/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(note_id: UUID):
    try:
        rows = database().table("notes").delete().eq("id", str(note_id)).select("id").execute().data
        if not rows:
            raise HTTPException(status_code=404, detail="Note not found")
    except HTTPException:
        raise
    except Exception as exc:
        raise database_error(exc) from exc

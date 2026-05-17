"""FastAPI entrypoint for the Art Gallery Game backend."""

from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes import generate, health

app = FastAPI(
    title="Art Gallery Game API",
    version="0.1.0",
    description="Backend for the Art Gallery Game. Phase 1 scaffold.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(generate.router)


@app.get("/")
def root() -> dict[str, str]:
    return {"name": "art-gallery-game-backend", "version": "0.1.0"}

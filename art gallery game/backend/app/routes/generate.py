"""Art generation endpoint.

Phase 1: returns a deterministic placeholder image keyed off the prompt so the
frontend has something to render in the gallery. Phase 3 swaps this for a real
image-gen call (DALL-E / Replicate / Fal).
"""

from __future__ import annotations

import hashlib
import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

router = APIRouter(tags=["generate"])


class GenerateRequest(BaseModel):
    prompt: str = Field(min_length=1, max_length=2000)


class GenerateResponse(BaseModel):
    id: str
    prompt: str
    image_url: str
    created_at: str


def _placeholder_image_url(prompt: str) -> str:
    """Deterministic placeholder so each prompt produces a stable image.

    Uses picsum.photos with a seed derived from the prompt. No API key, no rate
    limits worth worrying about for local dev. We'll swap this out in Phase 3.
    """
    seed = hashlib.sha1(prompt.encode("utf-8")).hexdigest()[:12]
    return f"https://picsum.photos/seed/{seed}/768/768"


@router.post("/generate", response_model=GenerateResponse)
def generate(req: GenerateRequest) -> GenerateResponse:
    prompt = req.prompt.strip()
    if not prompt:
        raise HTTPException(status_code=400, detail="Prompt cannot be empty.")
    return GenerateResponse(
        id=str(uuid.uuid4()),
        prompt=prompt,
        image_url=_placeholder_image_url(prompt),
        created_at=datetime.now(timezone.utc).isoformat(),
    )

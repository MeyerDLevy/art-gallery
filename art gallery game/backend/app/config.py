"""Runtime configuration. Loaded from environment variables."""

from __future__ import annotations

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # Comma-separated string of origins. We split it in cors_origins() below.
    frontend_origin: str = "http://localhost:5173"

    # Used by uvicorn entrypoint; Railway injects PORT.
    port: int = 8000

    def cors_origins(self) -> list[str]:
        return [o.strip() for o in self.frontend_origin.split(",") if o.strip()]


settings = Settings()

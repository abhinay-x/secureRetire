"""
config.py – Application configuration loaded from environment variables.

All secrets are read from .env via python-dotenv.
Never hard-code credentials here.
"""

import os
from datetime import timedelta
from dotenv import load_dotenv

load_dotenv()


class Config:
    """Base configuration shared across all environments."""

    # ── Database ────────────────────────────────────────────
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "postgresql://localhost:5432/secureretire",
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {
        "pool_pre_ping": True,       # reconnect on stale connections (Neon cold-start)
        "pool_size": 5,
        "max_overflow": 10,
    }

    # ── JWT ─────────────────────────────────────────────────
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "CHANGE-ME")
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=30)

    # ── Encryption key (Fernet) ─────────────────────────────
    ENCRYPTION_KEY = os.getenv("ENCRYPTION_KEY", "")

    # ── CORS ────────────────────────────────────────────────
    CORS_ORIGINS = os.getenv("CORS_ORIGINS", "*")

"""
routes/dev.py – Developer-only helpers (seed data, health check).

These routes should be disabled or protected in production.
"""

import logging

import bcrypt
from flask import Blueprint, jsonify

from extensions import db
from models import User
from utils.encryption import encrypt_field

logger = logging.getLogger(__name__)
dev_bp = Blueprint("dev", __name__, url_prefix="/dev")


@dev_bp.route("/seed-user", methods=["POST"])
def seed_user():
    """
    Create a demo user with realistic sample financial data.

    Idempotent: if the demo user already exists, return it without error.
    """
    email = "demo@secureretire.com"
    existing = User.query.filter_by(email=email).first()

    if existing:
        logger.info("Demo user already exists (id=%d)", existing.id)
        return jsonify({
            "message": "Demo user already exists",
            "user_id": existing.id,
            "email": existing.email,
        }), 200

    password_hash = bcrypt.hashpw(b"Demo@12345!", bcrypt.gensalt()).decode()

    user = User(
        email=email,
        password_hash=password_hash,
        role="user",
        age=30,
        income=120000.0,
        expenses=60000.0,
        savings=500000.0,
        dependents=0,
        liabilities=0.0,
        encrypted_health_data=encrypt_field("No known conditions"),
    )
    db.session.add(user)
    db.session.commit()

    logger.info("Demo user seeded: id=%d", user.id)

    return jsonify({
        "message": "Demo user created",
        "user_id": user.id,
        "email": user.email,
        "password": "Demo@12345!",
        "role": user.role,
    }), 201


@dev_bp.route("/health", methods=["GET"])
def health_check():
    """Lightweight health-check for uptime monitors."""
    try:
        db.session.execute(db.text("SELECT 1"))
        return jsonify({"status": "healthy", "database": "connected"}), 200
    except Exception as exc:
        logger.error("Health check failed: %s", exc)
        return jsonify({"status": "unhealthy", "database": str(exc)}), 503

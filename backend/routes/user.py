"""
routes/user.py – User profile management (GET / POST).

Sensitive fields (health_data) are encrypted at rest via Fernet.
All routes are JWT-protected.
"""

import logging
from functools import wraps

from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt, get_jwt_identity, jwt_required

from extensions import db
from models import User
from utils.encryption import decrypt_field, encrypt_field

logger = logging.getLogger(__name__)
user_bp = Blueprint("user", __name__, url_prefix="/user")


# ── Role-based decorator ───────────────────────────────────
def role_required(*allowed_roles):
    """Decorator: restrict access to users whose JWT contains an allowed role."""
    def decorator(fn):
        @wraps(fn)
        @jwt_required()
        def wrapper(*args, **kwargs):
            claims = get_jwt()
            if claims.get("role") not in allowed_roles:
                return jsonify({"error": "Insufficient permissions"}), 403
            return fn(*args, **kwargs)
        return wrapper
    return decorator


# ── POST /user/profile ─────────────────────────────────────
@user_bp.route("/profile", methods=["POST"])
@jwt_required()
def update_profile():
    """Create or update the financial profile for the current user."""
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    data = request.get_json(silent=True) or {}

    # Update simple numeric fields
    for field in ("age", "income", "expenses", "savings", "dependents", "liabilities"):
        if field in data:
            setattr(user, field, data[field])

    # Encrypt sensitive health data before storing
    if "health_data" in data:
        user.encrypted_health_data = encrypt_field(str(data["health_data"]))

    db.session.commit()

    logger.info("Profile updated for user_id=%d", user_id)

    return jsonify({
        "message": "Profile updated",
        "profile": _serialize_profile(user),
    }), 200


# ── GET /user/profile ──────────────────────────────────────
@user_bp.route("/profile", methods=["GET"])
@jwt_required()
def get_profile():
    """Return the financial profile of the current user."""
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    return jsonify({"profile": _serialize_profile(user)}), 200


# ── Helpers ─────────────────────────────────────────────────
def _serialize_profile(user: User) -> dict:
    """Build a JSON-safe dict of the user's financial profile."""
    return {
        "user_id": user.id,
        "email": user.email,
        "role": user.role,
        "age": user.age,
        "income": user.income,
        "expenses": user.expenses,
        "savings": user.savings,
        "dependents": user.dependents,
        "liabilities": user.liabilities,
        "health_data": decrypt_field(user.encrypted_health_data or ""),
        "created_at": user.created_at.isoformat() if user.created_at else None,
    }

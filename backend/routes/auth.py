"""
routes/auth.py – Authentication endpoints (register, login, refresh).

All passwords are hashed with bcrypt.
JWT access + refresh token pair is returned on success.
Every login is recorded in LoginActivity for fraud analysis.
"""

import logging
from datetime import datetime, timezone

import bcrypt
from flask import Blueprint, jsonify, request
from flask_jwt_extended import (
    create_access_token,
    create_refresh_token,
    get_jwt_identity,
    jwt_required,
)

from extensions import db
from models import LoginActivity, User

logger = logging.getLogger(__name__)
auth_bp = Blueprint("auth", __name__, url_prefix="/auth")


# ── POST /auth/register ────────────────────────────────────
@auth_bp.route("/register", methods=["POST"])
def register():
    """Create a new user account."""
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    role = data.get("role", "user")

    # Basic validation
    if not email or not password:
        return jsonify({"error": "email and password are required"}), 400

    if role not in ("user", "admin"):
        return jsonify({"error": "role must be 'user' or 'admin'"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Email already registered"}), 409

    # Hash password with bcrypt
    password_hash = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

    user = User(email=email, password_hash=password_hash, role=role)
    db.session.add(user)
    db.session.commit()

    logger.info("User registered: %s (role=%s)", email, role)

    return jsonify({
        "message": "User registered successfully",
        "user_id": user.id,
        "email": user.email,
        "role": user.role,
    }), 201


# ── POST /auth/login ───────────────────────────────────────
@auth_bp.route("/login", methods=["POST"])
def login():
    """Authenticate user and return JWT token pair."""
    data = request.get_json(silent=True) or {}

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"error": "email and password are required"}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not bcrypt.checkpw(password.encode(), user.password_hash.encode()):
        logger.warning("Failed login attempt for %s from %s", email, request.remote_addr)
        return jsonify({"error": "Invalid email or password"}), 401

    # Record login activity
    activity = LoginActivity(
        user_id=user.id,
        ip_address=request.remote_addr or "unknown",
        device_info=request.headers.get("User-Agent", "unknown"),
    )
    db.session.add(activity)
    db.session.commit()

    # Issue tokens (identity is the user id as string)
    access_token = create_access_token(
        identity=str(user.id),
        additional_claims={"role": user.role, "email": user.email},
    )
    refresh_token = create_refresh_token(identity=str(user.id))

    logger.info("User logged in: %s from %s", email, request.remote_addr)

    return jsonify({
        "access_token": access_token,
        "refresh_token": refresh_token,
        "user_id": user.id,
        "role": user.role,
    }), 200


# ── POST /auth/refresh ─────────────────────────────────────
@auth_bp.route("/refresh", methods=["POST"])
@jwt_required(refresh=True)
def refresh():
    """Issue a new access token using a valid refresh token."""
    current_user_id = get_jwt_identity()
    user = User.query.get(int(current_user_id))

    if not user:
        return jsonify({"error": "User not found"}), 404

    access_token = create_access_token(
        identity=str(user.id),
        additional_claims={"role": user.role, "email": user.email},
    )

    logger.info("Token refreshed for user_id=%s", current_user_id)

    return jsonify({"access_token": access_token}), 200

"""
routes/fraud.py – Fraud / security-risk scoring endpoint.

The result is logged to AuditLog automatically.
"""

import logging

from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from extensions import db
from models import AuditLog, LoginActivity, User
from services.fraud_engine import calculate_fraud_score

logger = logging.getLogger(__name__)
fraud_bp = Blueprint("fraud", __name__, url_prefix="/fraud")


@fraud_bp.route("/score", methods=["GET"])
@jwt_required()
def fraud_score():
    """
    Compute the fraud / security-risk score for the current user.

    Optional query params:
        password          – plaintext password for strength check
        withdrawal_amount – latest requested withdrawal
        corpus            – total retirement corpus
    """
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    # Gather inputs
    password = request.args.get("password", "")
    withdrawal_amount = float(request.args.get("withdrawal_amount", 0))
    corpus = float(request.args.get("corpus", user.savings or 1))

    # Fetch login history for suspicious-login check
    activities = LoginActivity.query.filter_by(user_id=user_id).order_by(
        LoginActivity.timestamp.desc()
    ).limit(30).all()

    # Count recent failed logins (approximated: logins from different IPs in last 24 h)
    from datetime import datetime, timedelta, timezone
    cutoff = datetime.now(timezone.utc) - timedelta(hours=24)
    recent_logins = LoginActivity.query.filter(
        LoginActivity.user_id == user_id,
        LoginActivity.timestamp >= cutoff,
    ).count()
    failed_login_count = max(0, recent_logins - 1)  # rough heuristic

    result = calculate_fraud_score(
        password=password,
        login_activities=activities,
        current_ip=request.remote_addr or "unknown",
        current_device=request.headers.get("User-Agent", "unknown"),
        withdrawal_amount=withdrawal_amount,
        corpus=corpus,
        failed_login_count=failed_login_count,
    )

    # ── Audit trail ─────────────────────────────────────────
    audit = AuditLog(
        user_id=user_id,
        fraud_score=result["fraud_score"],
        event_type="fraud",
    )
    db.session.add(audit)
    db.session.commit()

    logger.info("Fraud score served for user_id=%d", user_id)
    return jsonify(result), 200

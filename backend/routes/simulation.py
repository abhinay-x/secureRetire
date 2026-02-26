"""
routes/simulation.py – Risk, retirement, and life-event simulation endpoints.

Every computation is logged to AuditLog for full traceability.
"""

import logging

from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from extensions import db
from models import AuditLog, User
from services.retirement_engine import run_simulation
from services.risk_engine import calculate_risk_score

logger = logging.getLogger(__name__)
simulation_bp = Blueprint("simulation", __name__, url_prefix="/simulation")


# ── GET /simulation/risk ────────────────────────────────────
@simulation_bp.route("/risk", methods=["GET"])
@jwt_required()
def risk_score():
    """Compute and return the user's risk score based on their stored profile."""
    user_id = int(get_jwt_identity())
    user = User.query.get(user_id)

    if not user:
        return jsonify({"error": "User not found"}), 404

    # Ensure the profile is complete enough
    required = ("age", "income", "expenses", "savings", "dependents", "liabilities")
    missing = [f for f in required if getattr(user, f) is None]
    if missing:
        return jsonify({"error": f"Incomplete profile – missing: {', '.join(missing)}"}), 400

    result = calculate_risk_score(
        age=user.age,
        income=user.income,
        expenses=user.expenses,
        savings=user.savings,
        dependents=user.dependents,
        liabilities=user.liabilities,
    )

    # ── Audit trail ─────────────────────────────────────────
    audit = AuditLog(
        user_id=user_id,
        risk_score=result["risk_score"],
        event_type="risk",
    )
    db.session.add(audit)
    db.session.commit()

    logger.info("Risk score served for user_id=%d", user_id)
    return jsonify(result), 200


# ── POST /simulation/retirement ─────────────────────────────
@simulation_bp.route("/retirement", methods=["POST"])
@jwt_required()
def retirement_simulation():
    """Run a Monte Carlo retirement simulation."""
    user_id = int(get_jwt_identity())
    data = request.get_json(silent=True) or {}

    corpus = data.get("corpus")
    annual_withdrawal = data.get("annual_withdrawal")
    inflation_rate = data.get("inflation_rate", 0.06)
    return_rate = data.get("return_rate", 0.10)
    stress_test = data.get("stress_test", False)

    if corpus is None or annual_withdrawal is None:
        return jsonify({"error": "corpus and annual_withdrawal are required"}), 400

    result = run_simulation(
        corpus=float(corpus),
        annual_withdrawal=float(annual_withdrawal),
        inflation_rate=float(inflation_rate),
        return_rate=float(return_rate),
        stress_test=bool(stress_test),
    )

    # ── Audit trail ─────────────────────────────────────────
    audit = AuditLog(
        user_id=user_id,
        sustainability_score=result["sustainability_score"],
        event_type="retirement",
    )
    db.session.add(audit)
    db.session.commit()

    logger.info("Retirement sim served for user_id=%d", user_id)
    return jsonify(result), 200


# ── POST /simulation/life-event ──────────────────────────────
@simulation_bp.route("/life-event", methods=["POST"])
@jwt_required()
def life_event_simulation():
    """
    Run a retirement simulation with a life-event override.

    Accepted life_event values: "medical", "job_loss"
    """
    user_id = int(get_jwt_identity())
    data = request.get_json(silent=True) or {}

    corpus = data.get("corpus")
    annual_withdrawal = data.get("annual_withdrawal")
    inflation_rate = data.get("inflation_rate", 0.06)
    return_rate = data.get("return_rate", 0.10)
    life_event = data.get("life_event")
    stress_test = data.get("stress_test", False)

    if corpus is None or annual_withdrawal is None:
        return jsonify({"error": "corpus and annual_withdrawal are required"}), 400

    if life_event not in ("medical", "job_loss"):
        return jsonify({"error": "life_event must be 'medical' or 'job_loss'"}), 400

    result = run_simulation(
        corpus=float(corpus),
        annual_withdrawal=float(annual_withdrawal),
        inflation_rate=float(inflation_rate),
        return_rate=float(return_rate),
        stress_test=bool(stress_test),
        life_event=life_event,
    )

    # ── Audit trail ─────────────────────────────────────────
    audit = AuditLog(
        user_id=user_id,
        sustainability_score=result["sustainability_score"],
        event_type="life_event",
    )
    db.session.add(audit)
    db.session.commit()

    logger.info("Life-event sim (%s) served for user_id=%d", life_event, user_id)
    return jsonify(result), 200

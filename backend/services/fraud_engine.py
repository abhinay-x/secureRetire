"""
services/fraud_engine.py – Rule-based fraud / security-risk scoring (0–100).

Signals evaluated (each worth 25 points):
    1. Weak password (length < 10, no digit, no special char)
    2. Suspicious login (new IP not seen in history)
    3. Large withdrawal (> 10 % of corpus)
    4. Multiple failed logins (≥ 3 in last 24 h) – modelled here as
       high login frequency from the same device within a short window

Every signal is explicit so the score is fully auditable.
"""

import logging
import re
from datetime import datetime, timedelta, timezone

from utils.anomaly import suspicious_login

logger = logging.getLogger(__name__)

# ── Fraud-level thresholds ──────────────────────────────────
LEVELS = [
    (0, 25, "Low"),
    (26, 50, "Medium"),
    (51, 75, "High"),
    (76, 100, "Critical"),
]


def _level(score: int) -> str:
    for low, high, label in LEVELS:
        if low <= score <= high:
            return label
    return "Unknown"


def _is_weak_password(password: str) -> bool:
    """Return True when the password fails basic strength checks."""
    if len(password) < 10:
        return True
    if not re.search(r"\d", password):
        return True
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        return True
    return False


def calculate_fraud_score(
    password: str = "",
    login_activities: list | None = None,
    current_ip: str = "",
    current_device: str = "",
    withdrawal_amount: float = 0.0,
    corpus: float = 1.0,
    failed_login_count: int = 0,
) -> dict:
    """
    Compute a fraud/security-risk score with full breakdown.

    Parameters
    ----------
    password            : plaintext password for strength check
    login_activities    : list of LoginActivity ORM objects
    current_ip          : IP of current session
    current_device      : device fingerprint of current session
    withdrawal_amount   : latest requested withdrawal
    corpus              : total retirement corpus
    failed_login_count  : number of failed logins in last 24 hours

    Returns
    -------
    dict  {fraud_score, fraud_level, breakdown}
    """
    breakdown: list[dict] = []
    score = 0

    # Signal 1 – Weak password
    weak = _is_weak_password(password) if password else False
    if weak:
        score += 25
        breakdown.append({"signal": "weak_password", "points": 25, "triggered": True, "detail": "Password does not meet strength requirements"})
    else:
        breakdown.append({"signal": "weak_password", "points": 0, "triggered": False, "detail": "Password meets strength requirements"})

    # Signal 2 – Suspicious login
    sus = suspicious_login(login_activities or [], current_ip, current_device)
    if sus:
        score += 25
        breakdown.append({"signal": "suspicious_login", "points": 25, "triggered": True, "detail": f"IP {current_ip} not seen in recent login history"})
    else:
        breakdown.append({"signal": "suspicious_login", "points": 0, "triggered": False, "detail": "Login from known IP"})

    # Signal 3 – Large withdrawal
    if corpus > 0 and (withdrawal_amount / corpus) > 0.10:
        score += 25
        pct = round((withdrawal_amount / corpus) * 100, 1)
        breakdown.append({"signal": "large_withdrawal", "points": 25, "triggered": True, "detail": f"Withdrawal is {pct}% of corpus (> 10% threshold)"})
    else:
        breakdown.append({"signal": "large_withdrawal", "points": 0, "triggered": False, "detail": "Withdrawal within 10% of corpus"})

    # Signal 4 – Multiple failed logins
    if failed_login_count >= 3:
        score += 25
        breakdown.append({"signal": "multiple_failed_logins", "points": 25, "triggered": True, "detail": f"{failed_login_count} failed logins in last 24 hours"})
    else:
        breakdown.append({"signal": "multiple_failed_logins", "points": 0, "triggered": False, "detail": "No excessive failed logins"})

    level = _level(score)

    logger.info("Fraud score computed: %d (%s)", score, level)

    # Transform breakdown into the format the frontend expects
    triggers = [
        {
            "trigger": item["signal"],
            "active": item["triggered"],
            "description": item["detail"],
        }
        for item in breakdown
    ]

    return {
        "fraud_score": score,
        "level": level.lower(),
        "triggers": triggers,
    }

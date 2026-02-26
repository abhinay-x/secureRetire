"""
utils/anomaly.py – Lightweight anomaly-detection helpers.

Currently provides:
  - overspending_check : flags withdrawals growing faster than inflation + 5 pp
  - suspicious_login   : compares current login to recent history
"""

import logging
from datetime import datetime, timedelta, timezone

logger = logging.getLogger(__name__)


def overspending_check(
    current_withdrawal: float,
    previous_withdrawal: float,
    inflation_rate: float,
) -> dict:
    """
    Flag overspending when withdrawal growth exceeds inflation + 5 percentage points.

    Returns
    -------
    dict with keys: flagged (bool), growth_rate, threshold, message
    """
    if previous_withdrawal <= 0:
        return {
            "flagged": False,
            "growth_rate": 0.0,
            "threshold": inflation_rate + 0.05,
            "message": "No previous withdrawal data to compare.",
        }

    growth_rate = (current_withdrawal - previous_withdrawal) / previous_withdrawal
    threshold = inflation_rate + 0.05

    flagged = growth_rate > threshold
    msg = (
        f"Overspending detected: withdrawal grew {growth_rate:.2%} vs threshold {threshold:.2%}"
        if flagged
        else "Withdrawal growth within acceptable range."
    )

    if flagged:
        logger.warning("Overspending flagged – growth=%.4f threshold=%.4f", growth_rate, threshold)

    return {
        "flagged": flagged,
        "growth_rate": round(growth_rate, 4),
        "threshold": round(threshold, 4),
        "message": msg,
    }


def suspicious_login(
    login_activities: list,
    current_ip: str,
    current_device: str,
) -> bool:
    """
    Return True when the current login looks suspicious compared to recent history.

    Heuristic: if the IP has never been seen in the last 30 logins, flag it.
    """
    if not login_activities:
        return False

    recent = login_activities[-30:]
    known_ips = {la.ip_address for la in recent}

    if current_ip not in known_ips:
        logger.warning(
            "Suspicious login detected – IP %s not in recent history", current_ip
        )
        return True

    return False

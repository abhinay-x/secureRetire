"""
services/risk_engine.py – Deterministic, rule-based risk scoring (0–100).

Every rule is explicit so the score is fully explainable to the end user.
"""

import logging

logger = logging.getLogger(__name__)

# ── Category thresholds ─────────────────────────────────────
CATEGORIES = [
    (0, 40, "Conservative"),
    (41, 70, "Moderate"),
    (71, 100, "Aggressive"),
]


def _categorise(score: int) -> str:
    """Map a numeric score to a human-readable risk category."""
    for low, high, label in CATEGORIES:
        if low <= score <= high:
            return label
    return "Unknown"


def calculate_risk_score(
    age: int,
    income: float,
    expenses: float,
    savings: float,
    dependents: int,
    liabilities: float,
) -> dict:
    """
    Compute a transparent risk score with full breakdown.

    Rules (each worth 20 points, max 100):
        +20  age < 35          → longer investment horizon
        +20  income > 1.5×exp  → healthy cash-flow margin
        +20  savings ≥ 12×exp  → 1-year emergency fund
        +20  dependents == 0   → no dependant financial obligations
        +20  liabilities == 0  → debt-free

    Returns
    -------
    dict  {risk_score, risk_category, breakdown}
    """
    breakdown: list[dict] = []
    score = 0

    # Rule 1 – Age
    if age < 35:
        score += 20
        breakdown.append({"rule": "age < 35", "points": 20, "met": True, "reason": "Longer investment horizon"})
    else:
        breakdown.append({"rule": "age < 35", "points": 0, "met": False, "reason": "Shorter investment horizon"})

    # Rule 2 – Income vs Expenses
    if income > expenses * 1.5:
        score += 20
        breakdown.append({"rule": "income > 1.5× expenses", "points": 20, "met": True, "reason": "Healthy cash-flow margin"})
    else:
        breakdown.append({"rule": "income > 1.5× expenses", "points": 0, "met": False, "reason": "Tight cash-flow margin"})

    # Rule 3 – Savings cushion
    if savings >= 12 * expenses:
        score += 20
        breakdown.append({"rule": "savings ≥ 12× expenses", "points": 20, "met": True, "reason": "Full 12-month emergency fund"})
    else:
        breakdown.append({"rule": "savings ≥ 12× expenses", "points": 0, "met": False, "reason": "Emergency fund below 12 months"})

    # Rule 4 – Dependents
    if dependents == 0:
        score += 20
        breakdown.append({"rule": "dependents == 0", "points": 20, "met": True, "reason": "No dependant obligations"})
    else:
        breakdown.append({"rule": "dependents == 0", "points": 0, "met": False, "reason": f"{dependents} dependant(s) increase financial responsibility"})

    # Rule 5 – Liabilities
    if liabilities == 0:
        score += 20
        breakdown.append({"rule": "liabilities == 0", "points": 20, "met": True, "reason": "Debt-free"})
    else:
        breakdown.append({"rule": "liabilities == 0", "points": 0, "met": False, "reason": "Outstanding liabilities present"})

    category = _categorise(score)

    logger.info("Risk score computed: %d (%s) for age=%d income=%.2f", score, category, age, income)

    return {
        "risk_score": score,
        "risk_category": category,
        "breakdown": breakdown,
    }

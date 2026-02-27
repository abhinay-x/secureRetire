"""
services/retirement_engine.py – Monte Carlo retirement-sustainability simulator.

Core features
-------------
- 100-run Monte Carlo simulation over a 30-year horizon
- Randomised annual return via normal distribution (pure Python)
- Inflation-adjusted expenses every year
- Stress-test mode (30 % market crash in year 1)
- Life-event overrides (medical, job_loss)
- Overspending detection integrated
"""

import logging
import math
import random
from datetime import datetime
from utils.anomaly import overspending_check

logger = logging.getLogger(__name__)

# ── Constants ───────────────────────────────────────────────
NUM_SIMULATIONS = 100
PROJECTION_YEARS = 30


def _gauss(mean: float, std: float, rng: random.Random) -> float:
    """Generate normal-distributed random value using pure Python."""
    return rng.gauss(mean, std)


def _median(values: list[float]) -> float:
    """Compute median of a list of floats."""
    sorted_vals = sorted(values)
    n = len(sorted_vals)
    if n == 0:
        return 0.0
    mid = n // 2
    if n % 2 == 0:
        return (sorted_vals[mid - 1] + sorted_vals[mid]) / 2.0
    return sorted_vals[mid]


def _run_single_simulation(
    corpus: float,
    annual_withdrawal: float,
    inflation_rate: float,
    return_mean: float,
    return_std: float,
    stress_test: bool = False,
    life_event: str | None = None,
    rng: random.Random | None = None,
) -> dict:
    """
    Execute one 30-year simulation path.

    Returns dict with:
        survived (bool), final_corpus (float), yearly_corpus (list[float])
    """
    if rng is None:
        rng = random.Random()

    balance = corpus
    withdrawal = annual_withdrawal
    yearly_corpus: list[float] = [round(balance, 2)]

    for year in range(1, PROJECTION_YEARS + 1):
        # ── Annual return (randomised) ──────────────────────
        annual_return = _gauss(return_mean, return_std, rng)

        # ── Stress test: 30 % crash in year 1 ──────────────
        if stress_test and year == 1:
            annual_return = -0.30

        # ── Life-event overrides ────────────────────────────
        effective_inflation = inflation_rate
        effective_withdrawal = withdrawal

        if life_event == "medical":
            effective_withdrawal *= 1.20        # +20 % withdrawal
            effective_inflation += 0.05         # +5 pp inflation
        elif life_event == "job_loss" and year <= 2:
            # Income = 0 for 2 years → must withdraw more from corpus
            effective_withdrawal *= 1.50

        # ── Grow corpus, subtract withdrawal ────────────────
        balance = balance * (1 + annual_return) - effective_withdrawal

        # ── Inflate withdrawal for next year ────────────────
        withdrawal *= (1 + effective_inflation)

        yearly_corpus.append(round(max(balance, 0), 2))

        if balance <= 0:
            # Pad remaining years with 0
            yearly_corpus.extend([0.0] * (PROJECTION_YEARS - year))
            return {
                "survived": False,
                "final_corpus": 0.0,
                "yearly_corpus": yearly_corpus,
            }

    return {
        "survived": True,
        "final_corpus": round(balance, 2),
        "yearly_corpus": yearly_corpus,
    }


def run_simulation(
    corpus: float,
    annual_withdrawal: float,
    inflation_rate: float = 0.06,
    return_rate: float = 0.10,
    return_std: float = 0.12,
    stress_test: bool = False,
    life_event: str | None = None,
) -> dict:
    """
    Run the full Monte Carlo simulation and summarise results.

    Parameters
    ----------
    corpus             : current retirement corpus
    annual_withdrawal  : yearly spending need
    inflation_rate     : expected annual inflation (default 6 %)
    return_rate        : mean expected annual return (default 10 %)
    return_std         : std-dev of annual return (default 12 %)
    stress_test        : if True, impose a 30 % crash in year 1
    life_event         : None | "medical" | "job_loss"

    Returns
    -------
    dict with sustainability_score, years_lasted, projection,
    insight, best/median/worst case, and overspending flag.
    """
    rng = random.Random(42)  # reproducible across runs
    results: list[dict] = []

    for _ in range(NUM_SIMULATIONS):
        sim = _run_single_simulation(
            corpus=corpus,
            annual_withdrawal=annual_withdrawal,
            inflation_rate=inflation_rate,
            return_mean=return_rate,
            return_std=return_std,
            stress_test=stress_test,
            life_event=life_event,
            rng=rng,
        )
        results.append(sim)

    # ── Aggregate ───────────────────────────────────────────
    final_corpuses = [r["final_corpus"] for r in results]
    survived_count = sum(1 for r in results if r["survived"])
    sustainability_score = round((survived_count / NUM_SIMULATIONS) * 100, 1)

    best_case = round(max(final_corpuses), 2)
    worst_case = round(min(final_corpuses), 2)
    median_case = round(_median(final_corpuses), 2)

    # Build median projection array (element-wise median across all runs)
    all_paths = [r["yearly_corpus"] for r in results]
    num_years = PROJECTION_YEARS + 1
    median_path: list[float] = []
    for i in range(num_years):
        values = [path[i] for path in all_paths if i < len(path)]
        median_path.append(round(_median(values), 2))

    # Calculate years lasted (median)
    years_lasted = PROJECTION_YEARS
    for i, val in enumerate(median_path):
        if val <= 0 and i > 0:
            years_lasted = i
            break

    # Build projection in the format frontend expects: [{year, corpus}]
    current_year = datetime.now().year
    projection = [
        {"year": current_year + i, "corpus": median_path[i]}
        for i in range(len(median_path))
    ]

    # Generate AI insight
    insight = _generate_insight(
        sustainability_score, years_lasted, corpus, annual_withdrawal, life_event
    )

    # ── Overspending detection ──────────────────────────────
    year1_withdrawal = annual_withdrawal
    year2_withdrawal = annual_withdrawal * (1 + inflation_rate)
    overspending = overspending_check(year2_withdrawal, year1_withdrawal, inflation_rate)

    logger.info(
        "Simulation complete: sustainability=%.1f%% median=%.2f stress=%s event=%s",
        sustainability_score,
        median_case,
        stress_test,
        life_event,
    )

    return {
        "sustainability_score": sustainability_score,
        "years_lasted": years_lasted,
        "projection": projection,
        "insight": insight,
        "best_case": best_case,
        "median_case": median_case,
        "worst_case": worst_case,
        "overspending": overspending,
        "simulations_run": NUM_SIMULATIONS,
        "projection_years": PROJECTION_YEARS,
        "stress_test_applied": stress_test,
        "life_event_applied": life_event,
    }


def _generate_insight(
    sustainability_score: float,
    years_lasted: int,
    corpus: float,
    annual_withdrawal: float,
    life_event: str | None,
) -> str:
    """Generate a contextual AI insight based on simulation results."""
    if life_event == "medical":
        return (
            f"Under a medical emergency scenario, your corpus sustainability drops to "
            f"{sustainability_score}% with funds lasting ~{years_lasted} years. "
            f"Consider building an emergency health fund of 6-12 months' expenses "
            f"to protect your retirement savings from unexpected medical costs."
        )
    elif life_event == "job_loss":
        return (
            f"In a job loss scenario, your sustainability score is {sustainability_score}%. "
            f"Your corpus would last approximately {years_lasted} years. Building a "
            f"dedicated emergency fund covering 12-18 months of expenses would significantly "
            f"reduce the impact on your long-term retirement plan."
        )

    if sustainability_score >= 85:
        return (
            f"Excellent! Your retirement corpus is projected to last {years_lasted} years "
            f"with a {sustainability_score}% sustainability score. Your financial plan is "
            f"well-structured. Consider diversifying into index funds for additional stability."
        )
    elif sustainability_score >= 60:
        monthly_extra = round(corpus * 0.005 / 12)
        return (
            f"Your retirement corpus is projected to last {years_lasted} years with a "
            f"{sustainability_score}% sustainability score. Consider increasing monthly "
            f"SIP contributions by ₹{monthly_extra:,} to extend coverage to 30+ years. "
            f"Reducing discretionary spending by 10% would improve your score significantly."
        )
    else:
        return (
            f"Your sustainability score of {sustainability_score}% indicates significant risk. "
            f"Your corpus may only last {years_lasted} years. Urgent action recommended: "
            f"increase savings rate, reduce expenses, or consider delaying retirement by "
            f"2-3 years to build a larger corpus."
        )

"""
services/retirement_engine.py – Monte Carlo retirement-sustainability simulator.

Core features
-------------
- 100-run Monte Carlo simulation over a 30-year horizon
- Randomised annual return via normal distribution
- Inflation-adjusted expenses every year
- Stress-test mode (30 % market crash in year 1)
- Life-event overrides (medical, job_loss)
- Overspending detection integrated
"""

import logging
import numpy as np
import pandas as pd
from utils.anomaly import overspending_check

logger = logging.getLogger(__name__)

# ── Constants ───────────────────────────────────────────────
NUM_SIMULATIONS = 100
PROJECTION_YEARS = 30


def _run_single_simulation(
    corpus: float,
    annual_withdrawal: float,
    inflation_rate: float,
    return_mean: float,
    return_std: float,
    stress_test: bool = False,
    life_event: str | None = None,
    rng: np.random.Generator | None = None,
) -> dict:
    """
    Execute one 30-year simulation path.

    Returns dict with:
        survived (bool), final_corpus (float), yearly_corpus (list[float])
    """
    if rng is None:
        rng = np.random.default_rng()

    balance = corpus
    withdrawal = annual_withdrawal
    yearly_corpus: list[float] = [round(balance, 2)]

    for year in range(1, PROJECTION_YEARS + 1):
        # ── Annual return (randomised) ──────────────────────
        annual_return = rng.normal(return_mean, return_std)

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
    dict with sustainability_score, best/median/worst case,
    projection_array (median path), and overspending flag.
    """
    rng = np.random.default_rng(seed=42)  # reproducible across runs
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
    median_case = round(float(np.median(final_corpuses)), 2)

    # Build median projection array (element-wise median across all runs)
    all_paths = np.array([r["yearly_corpus"] for r in results])
    median_path = np.median(all_paths, axis=0).round(2).tolist()

    # ── Overspending detection ──────────────────────────────
    # Compare withdrawn amount in projected year 2 vs year 1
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
        "best_case": best_case,
        "median_case": median_case,
        "worst_case": worst_case,
        "projection_array": median_path,
        "overspending": overspending,
        "simulations_run": NUM_SIMULATIONS,
        "projection_years": PROJECTION_YEARS,
        "stress_test_applied": stress_test,
        "life_event_applied": life_event,
    }

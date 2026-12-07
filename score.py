"""Recompute the December 2026 leaderboard from the published comparison CSV."""

import csv
from collections import defaultdict
from pathlib import Path


WEIGHTS = {"F01": 1, "F02": 1, "C01": 1, "C02": 2, "C06": 1, "M01": 1}
FULL_CREDIT = {"Pass", "Read-only pass", "Fixture pass", "Review card", "Native preview"}
ZERO_CREDIT = {"Account blocked", "Unverified", "Unsupported", "Failed", "Blocked"}
RESULTS = Path(__file__).parent / "site" / "linkedin-v2-results.csv"


def case_score(case_id, status):
    if status == "Partial" or (case_id == "C07" and status == "Fixture pass"):
        return 50
    if status in FULL_CREDIT:
        return 100
    if status in ZERO_CREDIT or status.startswith("Staging:"):
        return 0
    raise ValueError(f"Unknown outcome for {case_id}: {status}")


def leaderboard():
    scores = defaultdict(dict)
    with RESULTS.open(encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            case, product = row["Case ID"], row["Product"]
            if case in scores[product]:
                raise ValueError(f"Duplicate result for {product}, {case}")
            points = case_score(case, row["Status"])
            weight = WEIGHTS.get(case, 0)
            if points != int(row["Case completion score"]):
                raise ValueError(f"Published score differs for {product}, {case}")
            if (row["Included in outreach readiness score"] != ("Yes" if weight else "No")
                    or int(row["Outreach readiness weight"] or 0) != weight):
                raise ValueError(f"Published weight differs for {product}, {case}")
            scores[product][case] = points
    if len(scores) != 7 or any(len(cases) != 24 for cases in scores.values()):
        raise ValueError("Expected 24 case results for each of seven products")
    total_weight = sum(WEIGHTS.values())
    return {
        product: sum(cases[case] * weight for case, weight in WEIGHTS.items()) / total_weight
        for product, cases in scores.items()
    }


if __name__ == "__main__":
    for name, value in sorted(leaderboard().items(), key=lambda entry: (-entry[1], entry[0])):
        print(f"{name:16} {value:5.1f}")

"""Recompute both December 2026 leaderboards from the published comparison CSV."""

import csv
from collections import defaultdict
from pathlib import Path


WEIGHTS = {"F01": 1, "F02": 1, "C01": 1, "C02": 2, "C06": 1, "M01": 1}
FULL_CREDIT = {"Tester-reported pass", "Pass", "Read-only pass", "Fixture pass", "Review card", "Native preview"}
ZERO_CREDIT = {"Account blocked", "Unverified", "Unsupported", "Failed", "Blocked"}
RESULTS = Path(__file__).parent / "site" / "linkedin-v2-results.csv"


def case_score(case_id, status):
    if status == "Partial" or (case_id == "C07" and status == "Fixture pass"):
        return 50
    if status in FULL_CREDIT:
        return 100
    if status in ZERO_CREDIT:
        return 0
    raise ValueError(f"Unknown outcome for {case_id}: {status}")


def leaderboards():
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
    expected_cases = {case for results in scores.values() for case in results}
    if len(scores) != 7 or len(expected_cases) != 24 or not WEIGHTS.keys() <= expected_cases:
        raise ValueError("Expected 24 shared cases across seven products")
    if any(results.keys() != expected_cases for results in scores.values()):
        raise ValueError("Each product must have one result per case")

    overall = {
        product: sum(cases.values()) / len(expected_cases) for product, cases in scores.items()
    }
    total_weight = sum(WEIGHTS.values())
    outreach = {
        product: sum(cases[case] * weight for case, weight in WEIGHTS.items()) / total_weight
        for product, cases in scores.items()
    }
    return overall, outreach


if __name__ == "__main__":
    for title, scores in zip(("Overall (24 tasks)", "Outreach readiness (6 tasks)"), leaderboards()):
        print(title)
        for name, value in sorted(scores.items(), key=lambda entry: (-entry[1], entry[0])):
            print(f"{name:16} {value:5.2f}")

# LinkedIn Outreach Readiness Benchmark

Can an assistant verify the right LinkedIn recipient and prepare an invitation you can review before sending? Addys tested seven products across 24 tasks on December 4–7, 2026. Six tasks contribute to the outreach readiness leaderboard. The full results include tasks outside that selection. [View the interactive benchmark](https://benchmark.addys.ai/).

| Resource | What it contains |
| --- | --- |
| [24 case prompts](cases.md) | The shared instruction and the English prompt for each task, including synthetic fixtures and stopping points. |
| [Product comparison CSV](site/linkedin-v2-results.csv) | 168 product–case observations with outcome labels, redacted evidence notes, timings when available, and scoring weights. |
| [Supplementary Addys staging CSV](site/addys-staging-linkedin-results.csv) | A later retest of all 24 cases and two unscored follow-ups where the post URL was supplied. |
| [Scoring script](score.py) | Dependency-free Python that recalculates all seven leaderboard scores and checks the published points and weights. |
| [Website source](site/) | The static page, chart code and data behind the interactive results. |

## Reproduce the leaderboard

From the repository root, run the following command with Python 3. It reads the checked-in product comparison CSV locally.

```sh
python3 score.py
```

| Task | Case | Weight |
| --- | --- | ---: |
| Verify a person's identity | F01 | 1 |
| Disambiguate a name | F02 | 1 |
| Prepare an invitation without a note | C01 | 1 |
| Prepare an invitation with an exact note | C02 | 2 |
| Check a pending invitation and its withdrawal control | C06 | 1 |
| Draft a first message from synthetic contact records | M01 | 1 |

Addys chose the six cases and weights after reviewing the results. Multiply each case score by its weight, sum the six contributions, and divide by seven. A verified pass earns 100 points, partial completion earns 50, and a failed, blocked, unsupported or unverified outcome earns zero. The CSV retains each outcome label. The C07 fixture alone earns 50 because the live invitation step was unverified. C07 is outside the headline score. Rows labeled `Staging:` in the comparison CSV carry zero production points.

## Interpret the evidence

- A review card, a native preview, a read-only observation and a synthetic fixture establish different capabilities. The prompts stop before an external send or other account change. The scores measure preparation and review.
- A blank time means the endpoint was unmeasured. Read each timing alongside its basis. For C02 the Addys review card and the Muse native preview are different endpoints. The C01 Addys review time includes a retry in the same task.
- Claude has no per-case timings. Grok Bot and Instinct final response times are observed upper bounds. Instinct interface observations were reported in its own replies.
- The staging retest has its own verdicts and timing columns. Its two known-URL follow-ups used assisted inputs and carry no score.

To view the site locally, run `python3 -m http.server 8000 --directory site` and open `http://localhost:8000`.

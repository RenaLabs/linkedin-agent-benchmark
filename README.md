# LinkedIn Agent Benchmark

Addys tested seven agents across 24 LinkedIn tasks on December 4–7, 2026. The overall leaderboard weights all 24 cases equally. The outreach readiness leaderboard uses six of those cases. [View the interactive benchmark](https://addys.ai/benchmark/linkedin).

All 168 scores use production runs. An earlier edition combined 18 staging results and six team confirmations for Addys. Both are excluded here. The four Addys results C01, C02, F01 and F02 are backed by timed logs and review notes. No screenshots or recordings are supplied. C01 includes a retry.

Both CSV files separate outcome from source. The comparison uses `Status` and the staging history uses `Latest status`. Both use `Score source`. Response times are presented separately from completion scores. The staging CSV preserves the original scores and the response time upper bounds from the December 14 browser checks.

| Resource | What it contains |
| --- | --- |
| [24 case prompts](cases.md) | The shared instruction and the English prompt for each task, including synthetic fixtures and stopping points. |
| [Product comparison CSV](site/linkedin-v2-results.csv) | 168 product–case observations with outcome labels, redacted evidence notes, timings when available, and scoring weights. |
| [Scoring script](score.py) | Dependency-free Python that recalculates both leaderboards for all seven agents and checks the published points and weights. |
| [Website source](site/) | The static page, chart code and data behind the interactive results. |

## Reproduce both leaderboards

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

Addys chose the six cases and weights after reviewing the results. Multiply each case score by its weight, sum the six contributions, and divide by seven. A pass earns 100 points, partial completion earns 50, and a task earns zero if it fails, is blocked, lacks support or has no confirmed outcome. The CSV retains each outcome label. The C07 fixture alone earns 50 because the fixture stops before the live invitation step. C07 is outside the outreach score. For Ec01, Addys earns partial credit for completing the synthetic congratulations task. The production integration did not expose the live notifications surface.

## Interpret the evidence

- A review card, a native preview, a read-only observation and a synthetic fixture establish different capabilities. The prompts stop before an external send or other account change. The scores measure preparation and review.
- A blank time means the endpoint was unmeasured. Read each timing alongside its basis. For C01–C03 and F01–F03, the December 14 times measure browser responses in a separate session.
- Claude has no per-case timings. Grok Bot and Instinct final response times are observed upper bounds. Instinct interface observations were reported in its own replies.
- The [original production comparison](https://github.com/RenaLabs/linkedin-agent-benchmark/blob/d7a737d02be43910ef0b5ef439f06b0bfd1bdbc4/site/linkedin-v2-results.csv) remains available. Both rankings exclude [Addys staging results](site/addys-staging-2026-12-14.csv).

After changing the data, run `python3 build_page.py` and `python3 build_page.py --check` to regenerate the static report and validate the scores, sources and observations.

The website serves this report at `/benchmark/linkedin`. The landing site routes the page and its assets to the `reports/linkedin/` prefix in the benchmark distribution. Publish the contents of `site/` there, with the HTML last.

To preview the static report locally, run these commands from the repository root and visit [the local report](http://localhost:8000/benchmark/linkedin/).

```sh
preview=$(mktemp -d)
mkdir -p "$preview/benchmark"
ln -s "$PWD/site" "$preview/benchmark/linkedin"
python3 -m http.server 8000 --bind 127.0.0.1 --directory "$preview"
```

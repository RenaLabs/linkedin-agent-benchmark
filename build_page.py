"""Render the public report into marked regions. Run with --check in CI."""
import argparse
import csv
import hashlib
import json
import re
from html import escape as esc
from pathlib import Path

import score

SITE = Path(__file__).parent / "site"
PAGE = SITE / "index.html"
ROOT = "https://addys.ai/benchmark/linkedin"
KEYS = {"Addys": "addys", "Muse": "muse", "ChatGPT Work": "chatgpt", "Dots": "dots",
        "Grok Bot": "grok", "Claude": "claude", "Instinct": "instinct"}
overall, outreach = score.leaderboards()
ranked = sorted(KEYS, key=overall.get, reverse=True)
ordered = sorted(KEYS, key=outreach.get, reverse=True)
data = json.loads((SITE / "data.js").read_text().split("=", 1)[1].strip().rstrip(";"))
cases = {c["id"]: c for c in data["cases"]}
with score.RESULTS.open(encoding="utf-8-sig", newline="") as source:
    rows = {(r["Case ID"], r["Product"]): r for r in csv.DictReader(source)}


def details(cid, name):
    return cases[cid][KEYS[name]]


def points(cid, name):
    row = rows[cid, name]
    if row["Status"] != details(cid, name)["status"]:
        raise ValueError(f"Status mismatch for {cid} / {name}")
    return score.case_score(cid, row["Status"])


COMPACT = {"C01", "C02", "C03", "F01", "F02", "F03"}


def summary(cid, name):
    value = f"{points(cid, name)} pts"
    if cid in COMPACT:
        return "Pass · " + value if points(cid, name) == 100 else value
    return esc(details(cid, name)["status"]) + " · " + value


def me(name):
    return ' class="me"' if name == "Addys" else ""


def mark(cid, name):
    style = {100: "full", 50: "half", 0: "none"}[points(cid, name)]
    if details(cid, name)["status"] == "Account blocked":
        style = "blocked"
    return f'<i class="m {style}" aria-hidden="true"></i>'


def head(label, labels):
    cells = "".join(f'<th scope="col">{esc(x)}</th>' for x in [label, *labels])
    return f"<thead><tr>{cells}</tr></thead>"


def product_row(name, cells):
    return f'<tr{me(name)}><th scope="row">{esc(name)}</th>{"".join(cells)}</tr>'


def board():
    for name in ordered:
        value = outreach[name]
        rank = 1 + sum(v > value for v in outreach.values())
        style = " me" if name == "Addys" else ""
        yield (f'<li class="row{style}"><span class="rk">{rank}</span><span class="nm">{esc(name)}</span>'
               f'<span class="tr" aria-hidden="true" style="--w:{value}%"><span class="br"></span></span>'
               f'<span class="sc">{value:.2f}</span></li>')


def workflows():
    groups = data["groups"]
    values = {}
    for name in ranked:
        values[name] = [overall[name]]
        for group in groups:
            pts = [points(i, name) for i, c in cases.items() if c["group"] == group]
            values[name].append(sum(pts) / len(pts))
    best = list(map(max, zip(*values.values())))
    yield head("Agent", ["Overall", *groups]) + "<tbody>"
    for name in ranked:
        yield f'<tr{me(name)}><th scope="row"><a href="#agent-{KEYS[name]}">{esc(name)}</a></th>'
        for i, v in enumerate(values[name]):
            style = ' class="best"' if v == best[i] else ""
            label = str(int(v)) if v.is_integer() else f"{v:.2f}"
            yield f'<td{style}>{label}<i class="mb" aria-hidden="true"><b style="width:{v}%"></b></i></td>'
        yield "</tr>"
    yield "</tbody>"


def grid():
    yield head("Task", ordered) + "<tbody>"
    for cid, weight in score.WEIGHTS.items():
        badge = f' <span class="badge">×{weight}</span>' if weight > 1 else ""
        yield f'<tr><th scope="row"><span class="badge id">{cid}</span>{esc(cases[cid]["name"])}{badge}</th>'
        for name in ordered:
            status = esc(details(cid, name)["status"])
            yield f'<td{me(name)} title="{esc(name)} · {status}">{mark(cid, name)}<span class="vh">{status}</span></td>'
        yield "</tr>"
    yield '</tbody><tfoot><tr><th scope="row">Score</th>'
    yield "".join(f'<td{me(n)}>{outreach[n]:.2f}</td>' for n in ordered) + "</tr></tfoot>"


def card(cid, weight):
    obj = details(cid, "Addys")
    title = "Disambiguate namesakes" if cid == "F02" else cases[cid]["name"]
    if cid in COMPACT:
        return (f'<li class="card"><h3><span class="badge id">{cid}</span>{esc(title)}</h3>'
                f'<p>{points(cid, "Addys")} pts · Weight ×{weight}</p>'
                f'<a href="#case-{cid}">View evidence</a></li>')
    return (f'<li class="card"><h3><span class="badge id">{cid}</span>{esc(title)}</h3>'
            f'<p>{esc(obj["note"])}</p><small>{mark(cid, "Addys")}<span>{points(cid, "Addys")} points, '
            f'weight {weight}. {esc(obj["status"])}.</span></small></li>')


def invitation(cid, name):
    obj = details(cid, name)
    stage = obj.get("inviteStage") or obj["status"]
    if stage == "Partial":
        stage = "Profile and More button" if (cid, name) == ("C01", "Grok Bot") else "Invitation entry point"
    if stage == "Native preview" and name == "Dots":
        stage += " (self-reported)"
    time = rows[cid, name]["Review screen (seconds)"]
    note = "Review time not recorded" if points(cid, name) == 100 else ""
    if time:
        note = f"Review screen ≤{esc(time)} s"
    return f'<td><span class="cell">{mark(cid, name)}{points(cid, name)} pts</span><small>{esc(stage)}</small><small>{note}</small></td>'


def search(cid, name):
    obj = details(cid, name)
    value = points(cid, name)
    timing = "Time not recorded"
    if (cid, name) == ("F01", "Instinct"):
        timing = "Reused lookup"
    elif obj["time"] is not None:
        prefix = "≤" if name == "Grok Bot" or obj.get("timeUpper") else ""
        timing = f'{prefix}{obj["time"]:.1f} s'
    return (f'<td><span class="pbar"><i aria-hidden="true"><b style="width:{value}%"></b></i>'
            f'<span>{value} pts</span></span><small class="ps-score">{timing}</small></td>')


def evidence(cid, name):
    row = rows[cid, name]
    obj = details(cid, name)
    notes = [row["Evidence notes"]]
    if cid in COMPACT:
        notes.insert(0, row["Status"])
    if row["Final response (seconds)"]:
        notes.append(f'{row["Final response (seconds)"]} s · {row["Final response timing basis"]}')
    if obj.get("followup"):
        check = obj["followup"]
        notes = ["Browser check · Dec 14", check["summary"],
                 f'Response observed within {check["seconds"]:.1f} s',
                 "Timing comes from a separate browser session."]
    content = "".join(f"<p>{esc(note)}</p>" for note in notes)
    return (f'<td{me(name)}><details><summary>{summary(cid, name)}'
            f'</summary>{content}</details></td>')


def matrix():
    yield head("Task", KEYS) + "<tbody>"
    for cid, case in cases.items():
        yield f'<tr class="static-case" id="case-{cid}"><th scope="row">{cid} · {esc(case["name"])}</th>'
        for name in KEYS:
            yield evidence(cid, name)
        yield "</tr>"
    yield "</tbody>"


def agents():
    for name in KEYS:
        yield (f'<details id="agent-{KEYS[name]}"><summary>{esc(name)} · {overall[name]:.2f} overall · '
               f'{outreach[name]:.2f} outreach</summary><ul>')
        for cid in cases:
            yield (f'<li><a href="#case-{cid}">{cid} · {esc(cases[cid]["name"])}</a> '
                   f'· {summary(cid, name)}</li>')
        yield "</ul></details>"


def build(html):
    def put(key, contents):
        nonlocal html
        start, end = f"<!-- start:{key} -->", f"<!-- end:{key} -->"
        if html.count(start) != 1 or html.count(end) != 1:
            raise ValueError(f"Missing or duplicate marker for {key}")
        html = html.split(start)[0] + start + "\n" + contents + "\n" + end + html.split(end)[1]

    for asset in ("app.js", "style.css", "data.js", "share-card.png",
                  "linkedin-v2-results.csv", "addys-staging-2026-12-14.csv"):
        version = hashlib.sha256((SITE / asset).read_bytes()).hexdigest()[:10]
        html = re.sub(re.escape(asset) + r"\?v=\w+", f"{asset}?v={version}", html)
    csv_url = re.search(r'href="/benchmark/linkedin/(linkedin-v2-results.csv\?v=\w+)"', html)[1]
    dataset = {
        "@context": "https://schema.org", "@type": "Dataset",
        "name": "LinkedIn AI Agent Benchmark: 7 Agents, 24 Tasks", "url": ROOT,
        "description": "Six agents ran in production. Addys used a test build and confirmed six of its 24 outcomes. Tests stopped before sending.",
        "creator": {"@type": "Organization", "name": "Addys"},
        "temporalCoverage": "2026-12-04/2026-12-14",
        "distribution": {"@type": "DataDownload", "contentUrl": ROOT + "/" + csv_url, "encodingFormat": "text/csv"}
    }
    put("dataset", '<script type="application/ld+json">' + json.dumps(dataset, indent=2) + '</script>')
    put("compact", '<script type="application/json" id="compact-tasks">' + json.dumps(sorted(COMPACT)) + "</script>")
    put("rows", "\n".join(board()))
    put("wft", "\n".join(workflows()))
    put("grid6", "\n".join(grid()))
    put("did", "\n".join(card(i, w) for i, w in score.WEIGHTS.items()))
    for key, render, ids in [("stage", invitation, ("C01", "C02")), ("ps", search, ("F01", "F02"))]:
        put(key, "\n".join(product_row(n, [render(i, n) for i in ids]) for n in KEYS))
    put("mx", "\n".join(matrix()))
    put("agc", "\n".join(agents()))
    put("share-scores", "\n".join(product_row(n, [f"<td>{overall[n]:.2f}</td><td>{outreach[n]:.2f}</td>"])
                                  .replace('class="me"', 'class="share-addys"') for n in ranked))
    staging = {i: score.case_score(i, c["addys"].get("staging", c["addys"])["status"]) for i, c in cases.items()}
    weighted = sum(staging[i] * w for i, w in score.WEIGHTS.items()) / sum(score.WEIGHTS.values())
    put("original-staging", f"{sum(staging.values()) / len(staging):.2f} overall and {weighted:.2f} for outreach")
    put("staging-scores", "\n".join(
        f'<div><strong>{label}</strong><div class="pbar"><i aria-hidden="true"><b style="width:{v}%"></b></i>'
        f'<span>{v:.2f} / 100</span></div></div>'
        for label, v in [("Overall", overall["Addys"]), ("Outreach readiness", outreach["Addys"])]))
    return html


def validate(html):
    with (SITE / "addys-staging-2026-12-14.csv").open(encoding="utf-8-sig", newline="") as f:
        staging_rows = list(csv.DictReader(f))
    if len(staging_rows) != 24 or {r["Case ID"] for r in staging_rows} != set(cases):
        raise ValueError("Expected all 24 Addys staging cases")
    for r in staging_rows:
        cid = r["Case ID"]
        obj = details(cid, "Addys")
        row = rows[cid, "Addys"]
        if (r["Latest status"] != obj["status"] or int(r["Latest points"]) != points(cid, "Addys")
                or r["Score source"] != row["Score source"]
                or r["Score source"] != obj.get("scoreSource", "Original staging run")):
            raise ValueError(f"Addys score or source mismatch for {cid}")
        if cid in COMPACT:
            obs = obj["followup"]
            if (r["Browser check date"] != "2026-12-14"
                    or r["Second account observation (unscored)"] != obs["note"]
                    or float(r["Second account response upper bound (seconds)"]) != obs["seconds"]
                    or row["Final response (seconds)"] or row["Evidence notes"] != obj["note"]):
                raise ValueError(f"Check separate observations for {cid}")
    ids = re.findall(r'\sid="([^"]+)"', html)
    if len(ids) != len(set(ids)) or len([i for i in ids if i.startswith("case-")]) != 24:
        raise ValueError("Invalid anchors")
    if html.count('rel="canonical"') != 1 or html.count("<h1 ") != 1 or "noindex" in html.lower():
        raise ValueError("Check title, canonical or robots")
    scripts = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    if len(scripts) != 1 or json.loads(scripts[0])["@type"] != "Dataset":
        raise ValueError("Invalid dataset")
    if len(rows) != 168 or html.count("<details><summary>") != len(rows):
        raise ValueError("Expected 168 results")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    current = PAGE.read_text()
    result = build(current)
    validate(result)
    if args.check:
        if current != result:
            raise SystemExit("Run python3 build_page.py to refresh the report")
    else:
        PAGE.write_text(result)
    print("Validated 24 tasks and 168 results")

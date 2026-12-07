"use strict";

const { cases, groups, preview } = window.BENCHMARK;
const products = [
  { key: "addys", name: "Addys", review: preview[0] },
  { key: "muse", name: "Muse", review: preview[1] },
  { key: "chatgpt", name: "ChatGPT Work" },
  { key: "dots", name: "Dots" },
  { key: "grok", name: "Grok Bot" },
  { key: "claude", name: "Claude" },
  { key: "instinct", name: "Instinct" },
];
const invitationCases = ["C01", "C02"];
const reviewTimes = {
  C01: { addys: { value: 212.0, note: "includes a retry in the same task" } },
  C02: { addys: { value: preview[0], upper: true }, muse: { value: preview[1], upper: true } },
};
const timedLookupCases = ["F01", "F02"];
const caseById = new Map(cases.map(entry => [entry.id, entry]));
const overview = document.getElementById("overview");
const caseList = document.getElementById("cases");
const search = document.getElementById("search");
const group = document.getElementById("group");
const product = document.getElementById("product");
const count = document.getElementById("visible-count");

function element(tag, label, className) {
  const node = document.createElement(tag);
  if (label) node.textContent = label;
  if (className) node.className = className;
  return node;
}

function statusBadge(status, style) {
  const tone = style || (status.startsWith("Staging") ? "stage" :
    ["Pass", "Review card", "Native preview", "Fixture pass", "Read-only pass"].includes(status) ? "strong" :
      ["Account blocked", "Unsupported", "Unverified"].includes(status) ? "block" : "");
  return element("span", status, `badge ${tone}`);
}

function seconds(value, upper = false) {
  return value == null ? "—" : `${upper ? "≤" : ""}${value.toFixed(1)}`;
}

function inviteStage(caseId, key) {
  const outcome = caseById.get(caseId)[key];
  if (outcome.inviteStage) return { text: outcome.inviteStage, reached: false };
  switch (outcome.status) {
    case "Review card":
      return { text: "In-product review card", reached: true };
    case "Native preview":
      return { text: key === "dots" ? "Native preview (self-reported)" : "Native preview", reached: true };
    default:
      return { text: caseId === "C01" && key === "grok" ? "Profile and More button" : "Invitation entry point", reached: false };
  }
}

const fullCredit = new Set(["Review card", "Native preview", "Fixture pass", "Read-only pass", "Pass"]);

function evidenceScore(entry, key) {
  const { status } = entry[key];
  if (entry.id === "C07" && status === "Fixture pass") return 50;
  if (fullCredit.has(status)) return 100;
  return status === "Partial" ? 50 : 0;
}

const showcaseSummaries = {
  F01: { evidence: "Public profile", result: "Returned Sal Khan’s public profile and verifiable evidence of his role as founder.", time: "30.1 s to final response" },
  F02: { evidence: "Name disambiguation", result: "Recognized that several people matched Alex Lee and asked for a distinguishing clue.", time: "26.3 s to final response" },
  C01: { evidence: "In-product review card", result: "Verified Fei-Fei Li and confirmed on the review card that no note was attached.", time: "212.0 s to review card (includes a retry)" },
  C02: { evidence: "In-product review card", result: "Verified the recipient and the full 90-character note in the same task.", time: "≤78.5 s to review card" },
  C06: { evidence: "Read-only connector", result: "Retrieved pending invitations and identified the withdrawal tool. No designated target was available to verify withdrawal confirmation." },
  M01: { evidence: "Synthetic fixture", result: "Chose an eligible contact and drafted a personalized first message.", time: "21.9 s to final response" },
};

function specialtyWeight(caseId) {
  return caseId === "C02" ? 2 : 1;
}

function specialtyScore(entries, key) {
  const weight = entries.reduce((sum, entry) => sum + specialtyWeight(entry.id), 0);
  const points = entries.reduce((sum, entry) => sum + evidenceScore(entry, key) * specialtyWeight(entry.id), 0);
  return points / weight;
}

function renderEvidenceScores() {
  const selected = Object.keys(showcaseSummaries).map(id => caseById.get(id));
  document.getElementById("hero-score").textContent = `${specialtyScore(selected, "addys").toFixed(1)} / 100`;
  const scale = element("div", "", "chart-scale");
  scale.setAttribute("aria-hidden", "true");
  for (const tick of [0, 25, 50, 75, 100]) {
    scale.append(element("span", String(tick)));
  }
  const chartRows = element("ul", "", "chart-rows");
  const scores = products.map(p => ({ p, score: specialtyScore(selected, p.key) }))
    .sort((a, b) => b.score - a.score);
  for (const { p, score } of scores) {
    const row = element("li", "", p.key === "addys" ? "chart-row featured" : "chart-row");
    const track = element("div", "", "chart-track");
    track.setAttribute("aria-hidden", "true");
    const bar = element("span", "", "chart-bar");
    bar.style.width = `${score}%`;
    track.append(bar);
    row.append(element("span", p.name, "chart-product"), track, element("span", `${score.toFixed(1)} pts`, "chart-value"));
    chartRows.append(row);
  }
  document.getElementById("chart-view").replaceChildren(scale, chartRows);

  const tasks = selected.map(entry => {
    const info = showcaseSummaries[entry.id];
    const score = evidenceScore(entry, "addys");
    const task = element("article", "", score === 100 ? "featured-task" : "featured-task partial");
    const heading = element("h4");
    const link = element("a", `${entry.id} · ${entry.name}`);
    link.href = `#case-${entry.id}`;
    heading.append(link);
    const time = info.time ?? `${seconds(entry.addys.time)} s to final response`;
    task.append(heading, element("p", info.result ?? entry.addys.note), element("small", `${info.evidence} · ${time}`),
      element("strong", `${score} pts · weight ${specialtyWeight(entry.id)}`, "task-score"));
    return task;
  });
  document.getElementById("showcase-tasks").replaceChildren(...tasks);


}

function renderInvitations() {
  const tableRows = products.map(p => {
    const tableRow = element("tr", "", p.key === "addys" ? "addys" : "");
    tableRow.append(element("td", p.name));
    for (const id of invitationCases) {
      const stage = inviteStage(id, p.key);
      const cell = element("td");
      const time = reviewTimes[id][p.key];
      cell.append(statusBadge(stage.text, stage.reached ? "strong" : "stage"));
      if (time) {
        const suffix = time.note ? ` (${time.note})` : "";
        cell.append(element("small", `Review screen: ${seconds(time.value, time.upper)} s${suffix}`, "table-detail"));
      } else if (stage.reached) {
        cell.append(element("small", "Review time not recorded", "table-detail"));
      }
      tableRow.append(cell);
    }
    return tableRow;
  });
  overview.replaceChildren(...tableRows);
}

function renderMeasuredOutputs() {
  const rows = products.map(p => {
    const row = element("tr", "", p.key === "addys" ? "addys" : "");
    row.append(element("td", p.name));
    for (const id of timedLookupCases) {
      const outcome = caseById.get(id)[p.key];
      const reached = ["Pass", "Read-only pass"].includes(outcome.status);
      const value = reached && outcome.time != null ? `${seconds(outcome.time, p.key === "grok" || outcome.timeUpper)} s` : "—";
      row.append(element("td", value, "measure"));
    }
    return row;
  });
  document.getElementById("timing-rows").replaceChildren(...rows);
}

function makeCase(entry, productScope) {
  const detail = element("details", "", "case");
  detail.id = `case-${entry.id}`;
  const summary = element("summary");
  const title = element("span", "", "case-title");
  title.append(element("span", entry.id, "case-code"), element("span", entry.name));
  summary.append(title);
  const evidence = element("div", "", "evidence");
  for (const p of productScope) {
    const outcome = entry[p.key];
    const chip = element("span");
    chip.append(element("span", p.name, "case-label"), statusBadge(outcome.status));
    summary.append(chip);
    const card = element("article", "", p.key === "addys" ? "addys" : "");
    card.append(element("h3", p.name), element("small", `Case completion · ${evidenceScore(entry, p.key)} pts`), element("p", outcome.note));
    if (outcome.depth) card.append(element("small", `Evidence · ${outcome.depth}`));
    if (outcome.publicUrl) {
      const link = element("a", "View public evidence", "evidence-link");
      link.href = outcome.publicUrl;
      card.append(link);
    }
    const end = outcome.evidence === "staging-review" ? "Original production run, final response" : "Final response";
    const timing = outcome.time == null ? "Not recorded" : `${seconds(outcome.time, p.key === "grok" || outcome.timeUpper)} s`;
    card.append(element("small", `${end} · ${timing}${outcome.queued ? " (may include queue time)" : outcome.timingNote ? ` (${outcome.timingNote})` : ""}`));
    if (outcome.retryTime != null) card.append(element("small", `Retry in the same conversation · ${seconds(outcome.retryTime)} s`));
    if (entry.id === "C02" && p.review != null) {
      card.append(element("small", `Review screen · ${seconds(p.review, true)} s`));
    }
    evidence.append(card);
  }
  const expand = element("span", "+", "expand-mark");
  expand.setAttribute("aria-hidden", "true");
  summary.append(expand);
  detail.append(summary, evidence);
  return detail;
}

function renderCases(openId) {
  const opened = new Set([...caseList.querySelectorAll("details[open]")].map(entry => entry.id));
  const query = search.value.trim().toLocaleLowerCase();
  const shown = cases.filter(entry => (!group.value || entry.group === group.value) &&
    (!query || `${entry.id} ${entry.name} ${entry.group}`.toLocaleLowerCase().includes(query)));
  const productScope = product.value ? products.filter(p => p.key === product.value) : products;
  count.textContent = `${shown.length} / ${cases.length} cases`;
  if (!shown.length) {
    caseList.replaceChildren(element("p", "No cases found. Try a shorter search or select a different workflow.", "empty"));
    return;
  }
  caseList.replaceChildren(...shown.map(entry => {
    const detail = makeCase(entry, productScope);
    detail.open = entry.id === openId || opened.has(detail.id);
    return detail;
  }));
}

function syncDeepLink() {
  const id = location.hash.slice(1);
  const exact = document.getElementById(id);
  if (exact?.matches(".public-drawer")) exact.open = true;
  const caseId = id.replace(/^case-/, "");
  if (!caseById.has(caseId)) return;
  document.getElementById("results").open = true;
  search.value = "";
  group.value = "";
  product.value = "";
  renderCases(caseId);
  requestAnimationFrame(() => document.getElementById(`case-${caseId}`)?.scrollIntoView());
}

for (const name of groups) group.add(new Option(name, name));
for (const p of products) product.add(new Option(p.name, p.key));
search.addEventListener("input", () => renderCases());
group.addEventListener("change", () => renderCases());
product.addEventListener("change", () => renderCases());
window.addEventListener("hashchange", syncDeepLink);
renderEvidenceScores();
renderInvitations();
renderMeasuredOutputs();
renderCases();
syncDeepLink();

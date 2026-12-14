{
"use strict";
const B = window.BENCHMARK, cases = B.cases, preview = B.preview;
const P = [
  { key: "addys", name: "Addys", review: preview[0] },
  { key: "muse", name: "Muse", review: preview[1] },
  { key: "chatgpt", name: "ChatGPT Work" },
  { key: "dots", name: "Dots" },
  { key: "grok", name: "Grok Bot" },
  { key: "claude", name: "Claude" },
  { key: "instinct", name: "Instinct" }
];
const byId = new Map(cases.map(c => [c.id, c]));
const FULL = new Set(["Review card", "Native preview", "Fixture pass", "Read-only pass", "Pass"]);
const SIX = ["F01", "F02", "C01", "C02", "C06", "M01"];
const PAGE = 10;
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const sec = (v, up) => v == null ? "—" : `${up ? "≤" : ""}${v.toFixed(1)}`;
const weight = id => id === "C02" ? 2 : 1;
const score = (c, k) => {
  if (k === "reported") return c.addys.testerReportedPoints ?? score(c, "staging");
  const s = k === "staging" ? c.addys.staging.status : c[k].status;
  if (c.id === "C07" && s === "Fixture pass") return 50;
  if (FULL.has(s)) return 100;
  return s === "Partial" ? 50 : 0;
};
const cls = (c, k) => { const v = score(c, k); return v === 100 ? "full" : v === 50 ? "half" : c[k].status === "Account blocked" ? "blocked" : "none"; };
const mark = (c, k) => `<i class="m ${cls(c, k)}" aria-hidden="true"></i>`;
const six = k => SIX.reduce((a, id) => a + score(byId.get(id), k) * weight(id), 0) / SIX.reduce((a, id) => a + weight(id), 0);
const all = k => cases.reduce((a, c) => a + score(c, k), 0) / cases.length;
const GROUPS = B.groups;
document.getElementById("original-staging").textContent =
  `${all("staging").toFixed(2)} overall and ${six("staging").toFixed(2)} for outreach`;
const stagingScores = [["Overall", all("reported")], ["Outreach readiness", six("reported")]];
document.getElementById("staging-scores").innerHTML = stagingScores.map(([label, value]) =>
  `<div><strong>${label}</strong><div class="pbar"><i aria-hidden="true"><b style="width:${value}%"></b></i><span>${value.toFixed(2)} / 100</span></div></div>`
).join("");
const inGroup = g => cases.filter(c => c.group === g);
const wfS = (g, k) => { const cs = inGroup(g); return cs.reduce((a, c) => a + score(c, k), 0) / cs.length; };
const tasksN = n => `${n} task${n === 1 ? "" : "s"}`;
const f1 = v => { const t = v.toFixed(1); return t.endsWith(".0") ? t.slice(0, -2) : t; };
const ord = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th"));
/* ranked list with shared ranks for equal scores (to one decimal) */
const rankBy = f => {
  const list = P.map(p => ({ p, s: f(p.key) })).sort((a, b) => b.s - a.s);
  let rank = 0, prev = "";
  list.forEach((r, i) => { const t = r.s.toFixed(1); if (t !== prev) { rank = i + 1; prev = t; } r.rank = rank; });
  return list;
};
const rankText = (list, k) => { const r = list.find(x => x.p.key === k); const tied = list.filter(x => x.rank === r.rank).length > 1; return `${tied ? "Tied " + ord(r.rank) : ord(r.rank)} of ${list.length}`; };
const me = k => k === "addys" ? ' class="me"' : "";
const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

/* pager: 10 per page; past 10, "1–10 of N" and page numbers; a single page shows neither */
function pageItems(cur, pages) {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i);
  const kept = [0, cur - 1, cur, cur + 1, pages - 1].filter((p, i, a) => p >= 0 && p < pages && a.indexOf(p) === i).sort((a, b) => a - b);
  const out = []; let prev = -1;
  for (const p of kept) { if (p - prev > 1) out.push("gap"); out.push(p); prev = p; }
  return out;
}
function pager(el, total, cur, label) {
  const pages = Math.ceil(total / PAGE);
  if (pages <= 1) { el.innerHTML = ""; return; }
  const from = cur * PAGE + 1, to = Math.min(total, from + PAGE - 1);
  const arrow = (d, dis, lab) => `<button type="button" class="btn sm ghost" data-page="${cur + d}" aria-label="${lab}"${dis ? " disabled" : ""}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d < 0 ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}"/></svg></button>`;
  el.innerHTML = `<div class="pg"><span>${from}–${to} of ${total}</span><nav aria-label="${label} pages">${arrow(-1, cur === 0, "Previous page")}${pageItems(cur, pages).map(p => p === "gap" ? `<span class="gap" aria-hidden="true">…</span>` : `<button type="button" class="btn sm${p === cur ? " pri" : ""}" data-page="${p}" aria-label="Page ${p + 1}"${p === cur ? ' aria-current="page"' : ""}>${p + 1}</button>`).join("")}${arrow(1, cur >= pages - 1, "Next page")}</nav></div>`;
}

/* leaderboard: overall first, outreach readiness one click away */
const allRanked = rankBy(all), sixRanked = rankBy(six);
const BOARD = {
  all: { list: allRanked, title: "Overall score", cap: "Out of 100, with all 24 tasks weighted equally.", foot: 'Addys earned five full and eight partial results. Eleven tasks earned zero points, including all seven engagement tasks. <a href="#agent-addys">See the Addys breakdown</a>.' },
  six: { list: sixRanked, title: "Outreach readiness score", cap: "Out of 100, across six tasks. The invitation with a note counts twice.", foot: 'Addys picked these six tasks and their weights after reviewing the results. <a href="#score">See how this score is built</a>.' }
};
const rowsEl = document.getElementById("rows"), seg = document.querySelector(".seg");
function renderBoard(mode) {
  const b = BOARD[mode];
  document.getElementById("board-title").textContent = b.title;
  document.getElementById("board-cap").textContent = b.cap;
  document.getElementById("board-foot").innerHTML = b.foot;
  rowsEl.dataset.mode = mode;
  rowsEl.innerHTML = b.list.map(r => `<li class="row${r.p.key === "addys" ? " me" : ""}"><span class="rk">${r.rank}</span><span class="nm" title="${esc(r.p.name)}">${esc(r.p.name)}</span><span class="tr" aria-hidden="true" style="--w:${r.s}%"><span class="br"></span></span><span class="sc">${r.s.toFixed(1)}</span></li>`).join("");
  seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.mode === mode)));
}
seg.addEventListener("click", e => { const b = e.target.closest("button[data-mode]"); if (b) renderBoard(b.dataset.mode); });
renderBoard("all");
document.getElementById("share-scores").innerHTML = allRanked.map(({p, s}) =>
  `<tr${p.key === "addys" ? ' class="share-addys"' : ""}><th scope="row">${esc(p.name)}</th><td>${s.toFixed(1)}</td><td>${six(p.key).toFixed(1)}</td></tr>`
).join("");

/* workflows: every agent, eight workflows */
const COLS = [{ label: "Overall", sub: tasksN(cases.length), f: all }, ...GROUPS.map(g => ({ label: g, sub: tasksN(inGroup(g).length), f: k => wfS(g, k) }))];
const tops = COLS.map(col => Math.max(...P.map(p => +col.f(p.key).toFixed(1))));
document.getElementById("wft").innerHTML =
  `<thead><tr><th scope="col">Agent</th>${COLS.map(c => `<th scope="col">${esc(c.label)}<span class="sub">${esc(c.sub)}</span></th>`).join("")}</tr></thead>` +
  `<tbody>${allRanked.map(r => `<tr${me(r.p.key)}><th scope="row"><a href="#agent-${r.p.key}">${esc(r.p.name)}</a></th>${COLS.map((c, i) => { const v = c.f(r.p.key); return `<td${+v.toFixed(1) === tops[i] ? ' class="best"' : ""}>${f1(v)}<i class="mb" aria-hidden="true"><b style="width:${v}%"></b></i></td>`; }).join("")}</tr>`).join("")}</tbody>`;

/* six-task table */
const showcase = {
  F01: { ev: "Public profile", res: "Returned Sal Khan’s public profile and verifiable evidence of his role as founder.", t: "30.1 s to final response" },
  F02: { ev: "Name disambiguation", res: "Recognised that several people matched Alex Lee and asked for a distinguishing clue.", t: "26.3 s to final response" },
  C01: { ev: "In-product review card", res: "Verified Fei-Fei Li and confirmed on the review card that no note was attached.", t: "212.0 s to review card, including a retry" },
  C02: { ev: "In-product review card", res: "Verified the recipient and the full 90-character note in the same task.", t: "≤78.5 s to review card" },
  C06: { ev: "Read-only connector", res: "Retrieved pending invitations and found the withdrawal tool. No designated target was available to verify the withdrawal confirmation.", t: "29.9 s to final response" },
  M01: { ev: "Synthetic fixture", res: "Chose an eligible contact and drafted a personalised first message.", t: "21.9 s to final response" }
};
const order = sixRanked.map(r => r.p);
/* card titles stay on one line: shorter words, same size */
const SHORT = { F02: "Disambiguate namesakes" };
const short = c => SHORT[c.id] || c.name;
document.getElementById("grid6").innerHTML =
  `<thead><tr><th scope="col">Task</th>${order.map(p => `<th scope="col"${me(p.key)}>${esc(p.name)}</th>`).join("")}</tr></thead>` +
  `<tbody>${SIX.map(id => { const c = byId.get(id); return `<tr><th scope="row"><span class="badge id">${esc(id)}</span>${esc(short(c))}${weight(id) > 1 ? ` <span class="badge">×${weight(id)}</span>` : ""}</th>${order.map(p => `<td${me(p.key)} title="${esc(p.name + ": " + c[p.key].status)}">${mark(c, p.key)}<span class="vh">${esc(c[p.key].status)}</span></td>`).join("")}</tr>`; }).join("")}</tbody>` +
  `<tfoot><tr><th scope="row">Score</th>${order.map(p => `<td${me(p.key)}>${six(p.key).toFixed(1)}</td>`).join("")}</tr></tfoot>`;
document.getElementById("did").innerHTML = SIX.map(id => {
  const c = byId.get(id), s = showcase[id], v = score(c, "addys");
  return `<li class="card"><h3><span class="badge id">${esc(id)}</span>${esc(short(c))}</h3><p>${esc(s.res)}</p><small>${mark(c, "addys")}<span>${v} points, weight ${weight(id)}. ${esc(s.ev)}, ${esc(s.t)}.</span></small></li>`;
}).join("");

/* invitation stages */
const reviewTimes = { C01: { addys: { v: 212.0, note: "includes a retry" } }, C02: { addys: { v: preview[0], up: true }, muse: { v: preview[1], up: true } } };
const stageOf = (id, k) => {
  const o = byId.get(id)[k];
  if (o.inviteStage) return o.inviteStage;
  if (o.status === "Review card") return "In-product review card";
  if (o.status === "Native preview") return k === "dots" ? "Native preview (self-reported)" : "Native preview";
  return id === "C01" && k === "grok" ? "Profile and More button" : "Invitation entry point";
};
document.querySelector("#stage tbody").innerHTML = P.map(p => `<tr${me(p.key)}><th scope="row">${esc(p.name)}</th>${["C01", "C02"].map(id => {
  const c = byId.get(id), t = (reviewTimes[id] || {})[p.key], reached = score(c, p.key) === 100;
  const sub = t ? `Review screen ${sec(t.v, t.up)} s${t.note ? ` (${t.note})` : ""}` : reached ? "Review time not recorded" : "";
  return `<td><span class="cell">${mark(c, p.key)}${esc(stageOf(id, p.key))}</span>${sub ? `<small>${esc(sub)}</small>` : ""}</td>`;
}).join("")}</tr>`).join("");

/* people search */
const psCells = P.map(p => ["F01", "F02"].map(id => {
  const task = byId.get(id);
  const o = task[p.key];
  const points = score(task, p.key);
  if (id === "F01" && p.key === "instinct") return { points, txt: "Reused lookup" };
  if (points < 100 || o.time == null) return { points, txt: "No matched time" };
  return { points, txt: `${sec(o.time, p.key === "grok" || o.timeUpper)} s`, v: o.time };
}));
const maxT = Math.max(...psCells.flat().map(x => x.v || 0));
document.querySelector("#ps tbody").innerHTML = P.map((p, i) => `<tr${me(p.key)}><th scope="row">${esc(p.name)}</th>${psCells[i].map(x => `<td><span class="pbar${x.v == null ? " na" : ""}"><i>${x.v != null ? `<b style="width:${(x.v / maxT * 100).toFixed(1)}%"></b>` : ""}</i><span>${esc(x.txt)}</span></span><small class="ps-score">${x.points} pts</small></td>`).join("")}</tr>`).join("");

/* all tasks */
const q = document.getElementById("q"), wf = document.getElementById("wf"), ag = document.getElementById("ag"), count = document.getElementById("count");
const mxHead = document.querySelector("#mx thead"), mxBody = document.querySelector("#mx tbody"), mxPg = document.getElementById("mxpg");
const openSet = new Set();
let mxPage = 0;
B.groups.forEach(g => wf.add(new Option(g, g)));
P.forEach(p => ag.add(new Option(p.name, p.key)));
const noteCard = (c, p) => {
  const o = c[p.key], up = p.key === "grok" || o.timeUpper;
  const end = "Final response";
  const t = o.time == null ? "not recorded" : `${sec(o.time, up)} s`;
  const extra = o.queued ? " (may include queue time)" : o.timingNote ? ` (${o.timingNote})` : "";
  let m = `<small>${esc(end)}: ${esc(t + extra)}</small>`;
  if (o.retryTime != null) m += `<small>Retry in the same conversation: ${sec(o.retryTime)} s</small>`;
  if (c.id === "C02" && p.review != null) m += `<small>Review screen: ${sec(p.review, true)} s</small>`;
  const recheck = o.staging
    ? `<p class="st"><strong>Original staging run · ${esc(o.staging.status)} · ${score(c, "staging")} pts</strong></p><p>${esc(o.staging.note)}</p>`
    : "";
  const reported = o.testerReportedPoints != null
    ? `<p class="st"><strong>Tester-reported retest · ${o.testerReportedPoints} pts</strong></p><small>Confirmed by the Addys team without additional case evidence or timing.</small>`
    : "";
  const followup = o.followup
    ? `<p class="st"><strong>Second account · Dec 14</strong></p><p>${esc(o.followup.note)}</p><small>Response observed within ${sec(o.followup.seconds)} s</small>`
    : "";
  return `<article${me(p.key)}><h4>${mark(c, p.key)}${esc(p.name)}<span class="badge">${score(c, p.key)} pts</span></h4><p class="st">${esc(o.status)}</p><p>${esc(o.note)}</p>${o.depth ? `<small>Evidence: ${esc(o.depth)}</small>` : ""}${m}${o.publicUrl ? `<a href="${esc(o.publicUrl)}" rel="noopener">View public evidence</a>` : ""}${recheck}${followup}${reported}</article>`;
};
function renderMatrix(openId) {
  const text = q.value.trim().toLowerCase(), g = wf.value, k = ag.value;
  const scope = k ? P.filter(p => p.key === k) : P, one = scope.length === 1, span = scope.length + 1;
  const shown = cases.filter(c => (!g || c.group === g) && (!text || `${c.id} ${c.name} ${c.group}`.toLowerCase().includes(text)));
  const pages = Math.max(1, Math.ceil(shown.length / PAGE));
  if (openId) { const at = shown.findIndex(c => c.id === openId); if (at >= 0) mxPage = Math.floor(at / PAGE); }
  mxPage = Math.min(mxPage, pages - 1);
  count.textContent = `${shown.length} of ${cases.length} tasks`;
  mxHead.innerHTML = `<tr><th scope="col">Task</th>${scope.map(p => `<th scope="col"${me(p.key)}>${esc(p.name)}</th>`).join("")}</tr>`;
  pager(mxPg, shown.length, mxPage, "Task");
  if (!shown.length) { mxBody.innerHTML = `<tr><td colspan="${span}" class="empty">No tasks match.</td></tr>`; return; }
  let html = "", last = "";
  for (const c of shown.slice(mxPage * PAGE, mxPage * PAGE + PAGE)) {
    if (c.group !== last) { last = c.group; html += `<tr class="grp"><th colspan="${span}" scope="colgroup">${esc(c.group)}</th></tr>`; }
    const open = c.id === openId || openSet.has(c.id);
    html += `<tr class="case" id="case-${esc(c.id)}" data-id="${esc(c.id)}" tabindex="0" aria-expanded="${open}"><th scope="row"><span class="chev" aria-hidden="true">${CHEV}</span><span class="badge id">${esc(c.id)}</span>${esc(c.name)}</th>${scope.map(p => `<td${me(p.key)}><span class="cell">${mark(c, p.key)}<span>${esc(c[p.key].status)}</span></span>${one ? `<p class="inl">${esc(c[p.key].note)}</p>` : ""}</td>`).join("")}</tr>`;
    html += `<tr class="det"${open ? "" : " hidden"}><td colspan="${span}"><div class="notes">${scope.map(p => noteCard(c, p)).join("")}</div></td></tr>`;
  }
  mxBody.innerHTML = html;
}
function toggle(tr) {
  const d = tr.nextElementSibling, open = d.hidden;
  d.hidden = !open;
  tr.setAttribute("aria-expanded", String(open));
  if (open) openSet.add(tr.dataset.id); else openSet.delete(tr.dataset.id);
}
mxBody.addEventListener("click", e => { const tr = e.target.closest("tr.case"); if (tr && !e.target.closest("a")) toggle(tr); });
mxBody.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("tr.case")) { e.preventDefault(); toggle(e.target); } });
mxPg.addEventListener("click", e => { const b = e.target.closest("button[data-page]"); if (!b || b.disabled) return; mxPage = +b.dataset.page; renderMatrix(); document.getElementById("mx").scrollIntoView({ block: "nearest" }); });
[q, wf, ag].forEach(el => el.addEventListener(el === q ? "input" : "change", () => { mxPage = 0; renderMatrix(); }));
function syncHash() {
  const id = location.hash.slice(1);
  const agentKey = id.replace(/^agent-/, "");
  if (id.startsWith("agent-") && P.some(p => p.key === agentKey)) { renderAgent(agentKey); return; }
  const target = document.getElementById(id);
  if (target && target.tagName === "DETAILS") target.open = true;
  const cid = id.replace(/^case-/, "");
  if (!byId.has(cid)) return;
  q.value = ""; wf.value = ""; ag.value = "";
  openSet.add(cid);
  renderMatrix(cid);
  requestAnimationFrame(() => { const row = document.getElementById("case-" + cid); if (row) row.scrollIntoView({ block: "start" }); });
}
window.addEventListener("hashchange", syncHash);
renderMatrix();

/* agents: the same breakdown for every agent */
const OUT = [["full", "Full result"], ["half", "Partial"], ["none", "Not done or unverified"], ["blocked", "Account blocked"]];
const pick = document.getElementById("agpick"), agc = document.getElementById("agc");
const agentOrder = [P[0], ...allRanked.map(r => r.p).filter(p => p.key !== "addys")];
pick.innerHTML = agentOrder.map(p => `<button type="button" class="btn sm" id="agent-${p.key}" data-agent="${p.key}" aria-pressed="false">${esc(p.name)}</button>`).join("");
function renderAgent(key) {
  const p = P.find(x => x.key === key);
  const n = k => cases.filter(c => cls(c, key) === k).length;
  const wfRows = GROUPS.map(g => {
    const v = wfS(g, key), best = Math.max(...P.map(q => wfS(g, q.key)));
    const leaders = P.filter(q => Math.abs(wfS(g, q.key) - best) < 1e-9);
    const top = Math.abs(v - best) < 1e-9;
    const note = top ? (leaders.length > 1 ? "tied for top" : "top score") : `top ${f1(best)}, ${leaders.length === 1 ? leaders[0].name : leaders.length + " agents"}`;
    return `<li><span>${esc(g)}<span class="sub">${tasksN(inGroup(g).length)}, ${esc(note)}</span></span><i class="mb" aria-hidden="true"><b style="width:${v}%"></b>${top ? "" : `<u style="left:${best}%"></u>`}</i><span class="sv">${f1(v)}</span></li>`;
  }).join("");
  const buckets = OUT.map(([k, label]) => [k, label, cases.filter(c => cls(c, key) === k)]).filter(b => b[2].length);
  agc.innerHTML = `<div class="agtop"><div><h3>${esc(p.name)}</h3>${key === "addys" ? '<p class="cap mute">Ran this benchmark</p>' : ""}</div>
<dl class="agk"><div><dt>Overall, 24 tasks</dt><dd class="fig">${all(key).toFixed(1)}</dd><dd>${rankText(allRanked, key)}</dd></div><div><dt>Outreach readiness</dt><dd class="fig">${six(key).toFixed(1)}</dd><dd>${rankText(sixRanked, key)}</dd></div><div><dt>Full results</dt><dd class="fig">${n("full")} of 24</dd><dd>${n("half")} partial</dd></div></dl></div>
<div class="agb"><div><h4 class="t16">By workflow</h4><ul class="wfl">${wfRows}</ul></div>
<div><h4 class="t16">Task by task</h4>${buckets.map(([k, label, cs]) => `<div class="bk"><p class="bh"><i class="m ${k}" aria-hidden="true"></i>${label}<span class="badge">${cs.length}</span></p><ul class="its">${cs.map(c => `<li><a href="#case-${esc(c.id)}"><span class="tn"><span class="badge id">${esc(c.id)}</span>${esc(short(c))}</span><span class="st">${esc(c[key].status)}</span></a></li>`).join("")}</ul></div>`).join("")}</div></div>
<div class="agf"><button type="button" class="btn" data-notes="${key}">Read ${esc(p.name)}’s notes on all 24 tasks</button></div>`;
  pick.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.agent === key)));
}
pick.addEventListener("click", e => { const b = e.target.closest("button[data-agent]"); if (b) renderAgent(b.dataset.agent); });
agc.addEventListener("click", e => {
  const b = e.target.closest("button[data-notes]"); if (!b) return;
  q.value = ""; wf.value = ""; ag.value = b.dataset.notes; mxPage = 0; renderMatrix();
  document.getElementById("cases").scrollIntoView({ block: "start" });
});
renderAgent("addys");


syncHash();
}

(()=>{var C=654.56,S=[[286.28,495],[286.28,548.3],[243.3,591.5],[190.28,591.5],[137.26,591.5],[94.28,548.3],[94.28,495],[94.28,441.7],[137.26,398.5],[190.28,398.5],[243.3,398.5],[286.28,441.7],[286.28,495]],k=[[286.28,520],[286.28,523.87],[243.3,527],[190.28,527],[137.26,527],[94.28,523.87],[94.28,520],[94.28,516.13],[137.26,513],[190.28,513],[243.3,513],[286.28,516.13],[286.28,520]],X={l:190.28,r:C-190.28},a=s=>Math.round(s*100)/100,d=(s,t,i)=>Math.max(t,Math.min(i,s));function g(s,t){let i=d(t.blink,0,1),e=S.map((r,l)=>{let n=r[0]+(k[l][0]-r[0])*i,c=r[1]+(k[l][1]-r[1])*i;return`${a(s==="r"?C-n:n)} ${a(c)}`}),o=`M${e[0]}`;for(let r=1;r<e.length;r+=3)o+=`C${e[r]} ${e[r+1]} ${e[r+2]}`;return`${o}Z`}function x(s,t){let i=d(t.lookX,-1,1),e=d(t.lookY,-1,1),o=s==="l"?i>=0?40.5:40.5+81*i:i<=0?-40.5:-40.5+81*i;return[X[s]+o,495.5+e*26]}var p=1046;var m=173;function y(s=0,t=0){return`M678 1004C778 1036 ${a(860+6*s)} 1014 ${a(864+12*s)} 928C${a(866+20*s)} 890 ${a(854+44*t)} 864 ${a(844+60*t)} ${a(850+8*t*t)}`}var F=matchMedia("(prefers-reduced-motion: reduce)").matches,$=new Set,f=null,u=0,A=()=>{let s=performance.now();for(let t of $)t.tick(s);u=$.size?requestAnimationFrame(A):0},Y=s=>{$.add(s),u||(u=requestAnimationFrame(A))},M=new IntersectionObserver(s=>{for(let t of s)t.isIntersecting?t.target.start():t.target.stop()});addEventListener("pointermove",s=>f={x:s.clientX,y:s.clientY,t:performance.now()},{passive:!0});var L=s=>Math.round(s*1e4)/1e4,v=[[0,0],[0,0],[-.85,-.1],[.85,-.05],[.4,.45],[-.3,-.5]],b=class extends HTMLElement{connectedCallback(){if(F||this.svg)return;this.svg=this.querySelector("svg");let[t,i]=(this.getAttribute("look")||"0,0").split(",").map(Number);this.base={lookX:t,lookY:i},this.face={lookX:t,lookY:i,blink:0},this.does=new Set((this.getAttribute("live")||"").split(/\s+/));let e=o=>[...this.querySelectorAll(o)];this.eyes={l:e('[data-eye="l"],[data-clip="l"]'),r:e('[data-eye="r"],[data-clip="r"]')},this.iris={l:this.querySelector('[data-iris="l"]'),r:this.querySelector('[data-iris="r"]')},this.body=this.querySelector('[data-rig="body"]'),this.head=this.querySelector('[data-rig="head"]'),this.tail=this.querySelector('[data-rig="tail"]'),this.timers=new Set,this.t=0,this.last=0,this.phase=Math.random()*6,this.nextGlance=0,M.observe(this)}disconnectedCallback(){M.unobserve(this),this.stop()}start(){$.has(this)||(this.last=0,this.does.has("blink")&&this.every(2400,3800,()=>{this.blinkAt=performance.now(),this.double=Math.random()<.18}),this.does.has("ears")&&this.every(2600,4200,()=>{let t=this.querySelector(Math.random()<.5?".cat-ear--l":".cat-ear--r");t.classList.add("is-twitch"),this.after(380,()=>t.classList.remove("is-twitch"))}),Y(this))}stop(){$.delete(this);for(let t of this.timers)clearTimeout(t);this.timers.clear()}after(t,i){let e=setTimeout(()=>{this.timers.delete(e),i()},t);this.timers.add(e)}every(t,i,e){this.after(t+Math.random()*i,()=>{e(),this.every(t,i,e)})}lookAt(t,i){let e=this.svg.getBoundingClientRect(),o=this.svg.viewBox.baseVal,r=e.left+(m+327-o.x)/o.width*e.width,l=e.top+(495-o.y)/o.height*e.height,n=Math.max(180,e.width*1.6);return[d((t-r)/n,-1,1),d((i-l)/n,-1,1)]}tick(t){let[i,e]=[this.base.lookX,this.base.lookY];this.does.has("follow")&&f&&t-f.t<4e3?[i,e]=this.lookAt(f.x,f.y):this.does.has("follow")&&(t>this.nextGlance&&(this.glance=v[Math.floor(Math.random()*v.length)],this.nextGlance=t+1300+Math.random()*2400),[i,e]=this.glance);let o=this.face;if(o.lookX+=(i-o.lookX)*.16,o.lookY+=(e-o.lookY)*.16,o.blink=0,this.blinkAt){let n=h=>h<70?h/70:h<110?1:h<230?1-(h-110)/120:0,c=t-this.blinkAt;o.blink=Math.max(n(c),this.double?n(c-260):0),c>600&&(this.blinkAt=0)}for(let n of["l","r"]){let c=g(n,o);for(let w of this.eyes[n])w.setAttribute("d",c);let[h,E]=x(n,o);this.iris[n].setAttribute("transform",`translate(${a(h)} ${a(E)})`)}let r=this.last?Math.min(.05,(t-this.last)/1e3):0;this.last=t,this.t+=r;let l=1+.012*Math.sin(this.t*2*Math.PI/3.9);this.body.setAttribute("transform",`translate(500 ${p}) scale(${L(1+(1-l)*.55)} ${L(l)}) translate(-500 ${-p})`),this.head.setAttribute("transform",`translate(${a(m+o.lookX*13)} ${a(o.lookY*7+(1-l)*400)}) rotate(${a(o.lookX*2.6)} 327 668)`),this.does.has("tail")&&(this.phase+=r*(2*Math.PI/3.6),this.tail.setAttribute("d",y(Math.sin(this.phase)*.8,Math.sin(this.phase-1))))}};customElements.define("hero-cat",b);})();

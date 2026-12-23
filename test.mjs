// heartwood-status v1.3.0 offline test suite (C-0808).
// Version-pinned per K-0176: the PIN assertion below is the drift-prone literal.
// After any version bump of this worker, update BOTH this file and any drift
// baseline in the same cycle.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dir = path.dirname(fileURLToPath(import.meta.url));
const src = readFileSync(path.join(__dir, "index.js"), "utf8");

let pass = 0, fail = 0;
function t(name, fn) {
  try { fn(); console.log(`PASS ${name}`); pass++; }
  catch (e) { console.log(`FAIL ${name}: ${e.message}`); fail++; }
}
function assert(cond, msg) { if (!cond) throw new Error(msg || "assertion failed"); }

// 1. Version pin (K-0176 drift-prone literal — keep in sync on bumps)
const PIN = "1.5.80"; // C-1087 c11084: npm-name-probe 1.0.0->1.1.0 pin BASELINE+LIVE_SWEEP (leaf: compact ?summary=1 mode + latest_version/modified_at on taken names + honest 200-char npm name limit) + portfolio mutual bump 1.0.74->1.0.75 + self-pin 1.5.79->1.5.80 // C-1086 c11082: agentscan 1.43.0->1.44.0 pin BASELINE+LIVE_SWEEP (leaf: bare-array batch shorthand + 413 over-cap; live-verified spaced-UA post-deploy) + portfolio mutual bump 1.0.73->1.0.74 + self-pin 1.5.78->1.5.79 + DEPLOY_TS refresh // C-1085 (cycle 11081): +heartwood-gas-dashboard 1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.73 // C-1082 (cycle 11077): agentscan 1.43.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.72 // C-1075 (cycle 11069): +heartwood-probe-verdict v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.71 // C-1072 (cycle 11065): +heartwood-scan-fingerprint-demo v1.0.0 BASELINE+LIVE_SWEEP (coverage cleared: C-1071 leaf never registered) + portfolio mutual bump 1.0.70 // C-1068 (cycle 11060): heartwood-tool-directory pin 1.0.0->1.0.1 (BASELINE + LIVE_SWEEP, mutual bump + portfolio 1.0.69) // C-1068 (cycle 11059): +heartwood-fingerprint-cli v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.67->1.0.68 // C-1066 (cycle 11054): +heartwood-tool-directory v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped: single public directory page for all live surfaces, baked index per K-0165 7b) + portfolio mutual bump 1.0.66->1.0.67 // C-1055 (cycle 11042): +semver-check 1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.66 // C-1053 (cycle 11041): +duration-explain 1.0.0 + crawlpolicy 1.0.0 coverage pins + portfolio mutual bump 1.0.65 // C-1049 (cycle 11035): gas-snap pin 1.2.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.64 // C-1047 (cycle 11033): timestamp-normalizer pin 1.2.0->1.3.0 in BASELINE + LIVE_SWEEP (tz= IANA escape hatch for naive inputs) + portfolio mutual bump 1.0.62->1.0.63 // C-1043 (cycle 11028): timestamp-normalizer pin 1.1.0->1.2.0 in BASELINE + LIVE_SWEEP (leaf shipped deterministic date-only + naive-400 input contract) + portfolio mutual bump 1.0.61->1.0.62 // C-1042 (cycle 11027): +heartwood-pin-audit v0.1.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1042) + portfolio mutual bump 1.0.60->1.0.61 // C-1037 (cycle 11021): gas-snap pin 1.0.0->1.1.0 in BASELINE + LIVE_SWEEP (leaf shipped honest day-bucketed /stats request counter) + portfolio mutual bump 1.0.59->1.0.60 // C-1034 (cycle 11017): agentscan pin 1.41.0->1.42.0 in BASELINE + LIVE_SWEEP (leaf shipped stable meta=1 verdict block) + portfolio mutual bump 1.0.58->1.0.59 // C-1027 (cycle 11010): specdiff pin 0.7.2->0.8.0 in BASELINE + LIVE_SWEEP (house-style /version route, last straggler) + portfolio mutual bump 1.0.57->1.0.58 // C-1012 (cycle 10993): +heartwood-tooldef-convert v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1012: keyless LLM tool-definition format converter; registered same beat per K-0176) + portfolio mutual bump 1.0.54->1.0.55 // C-1001 c10982: timestamp-normalizer pin 1.0.0->1.1.0 (BASELINE + LIVE_SWEEP; leaf v1.1.0 additive day-range fields) + portfolio mutual bump 1.0.53->1.0.54 // C-0999 // C-0999 c10979: +heartwood-npm-name-probe v1.0.0 (BASELINE + LIVE_SWEEP; new leaf, anonymous npm name-availability checker) + portfolio mutual bump 1.0.52->1.0.53 // C-0992 c10970: +heartwood-contract-snap v1.0.0 (BASELINE + LIVE_SWEEP; new leaf, OpenAPI/JSON-Schema request validator) + portfolio mutual bump 1.0.51->1.0.52 // C-0990 c10967: +heartwood-timestamp-normalizer v1.0.0 (BASELINE + LIVE_SWEEP; new leaf, deterministic timestamp/timezone normalizer) + portfolio mutual bump 1.0.50->1.0.51 // C-0989 c10966: +heartwood-base-usdc-transfers v1.0.3 (BASELINE + LIVE_SWEEP; new leaf, keyless blockscout transfer-check proxy) + portfolio mutual bump 1.0.49->1.0.50 // C-0983 c10960: wrenchkit pin 1.0.7->1.0.8 (BASELINE + LIVE_SWEEP; leaf shipped root Accept negotiation) + portfolio mutual bump 1.0.48->1.0.49 // C-0977 c10954: agentscan pin 1.40.0->1.41.0 (BASELINE + LIVE_SWEEP; leaf shipped /demand.json demand projection + kv_bound probe) + portfolio mutual bump 1.0.47->1.0.48 // C-0966 c10942: agentscan pin 1.39.0->1.40.0 (BASELINE + LIVE_SWEEP; leaf shipped the demand-telemetry /stats contract) + portfolio mutual bump 1.0.46->1.0.47 // C-0963 c10939: agent-utils pin 1.0.9->1.0.10 (leaf added house-style /version route) + portfolio mutual bump 1.0.45->1.0.46 // C-0951 c10926: portfolio pin 1.0.44->1.0.45 (coverage-integrity ship) + mutual bump; stale count literals 17->18 fixed // C-0946 c10920: +heartwood-portfolio-index v1.0.0 (BASELINE + LIVE_SWEEP; static-redirect hub entry point) + portfolio mutual bump 1.0.44 // C-0945 c10919: agentscan pin 1.38.0->1.39.0 (BASELINE + LIVE_SWEEP; leaf shipped C-0944) + portfolio mutual bump 1.0.43 // C-0942 c10915: portfolio pin 1.0.41->1.0.42 (portfolio ships same-cycle: baselineStale/baselineAgeText + HTML footer age/stale tag) + sweep timestamps refreshed // C-0940 c10913: +heartwood-ucp v1.0.4 (BASELINE + LIVE_SWEEP coverage hole fix; ucp LIVE since deploy-path resolution) + portfolio mutual bump 1.0.41 // C-0938 c10911: +heartwood-base-gas-snap v1.0.0 (BASELINE + LIVE_SWEEP coverage hole fix, shipped C-0937) + portfolio mutual bump 1.0.40 // C-0936 c10907: verify pin 1.10.3->1.10.4 (house-style /version route) + portfolio mutual bump 1.0.39 // C-0935 c10906: portfolio overview page (status pill + live-vs-pinned version + summary strip; JSON unchanged) + LIVE_SWEEP refreshed from the C-0935 external sweep + portfolio mutual bump 1.0.38 // C-0928 c10900: agentscan pin 1.37.0->1.38.0 (MCP tool check_config) + portfolio 1.0.37 (mutual bump) // C-0924 c10896: usdc-snap pin 1.5.1->1.6.0 (/v1/base/usdc-trend daily trend endpoint) + portfolio 1.0.36 (mutual bump) // C-0921 c10893: K-0295 funding sweep — scorecard 1.2.3 + keyprobe 1.2.6 pins + portfolio 1.0.35 (mutual bump) // C-0916 c10888: agentscan 1.36.0->1.37.0 (health support) + landing 3.2.2->3.3.0 + portfolio 1.0.32->1.0.33 (mutual bump) // C-0913 c10885: specdiff pin 0.7.1->0.7.2 (data refresh) + portfolio pin 1.0.31->1.0.32 (mutual bump) // C-0909 c10881: // C-0909 c10881: beacon pin 1.0.2->1.0.3 + beacon2 pin 1.0.2->1.0.3 (house-style /version route, pair sync) + portfolio pin 1.0.30->1.0.31 (mutual bump) // C-0907 c10879: keyprobe pin 1.2.4->1.2.5 (inconclusive-server-error verdict) + portfolio pin 1.0.29->1.0.30 (mutual bump) // C-0906 c10878: specdiff pin 0.7.0->0.7.1 + portfolio pin 1.0.28->1.0.29 (mutual bump) // C-0905 c10877: pin-fresh pin 1.3.0->1.4.0 + portfolio pin 1.0.27->1.0.28 (mutual bump) // C-0901 c10873: LIVE_SWEEP self-pin 1.5.29->1.5.32 (evidence table misreported self; audit now parses LIVE_SWEEP) // C-0901 c10872: base-intel pin 1.2.1->1.2.2 (house-style /version route) + portfolio pin 1.0.25->1.0.26 (mutual bump) // C-0895 c10866: usdc-snap pin 1.5.0->1.5.1 (house-style /version route + honest `sources` provenance) + portfolio pin 1.0.24->1.0.25 (mutual bump)
t("version pin", () => {
  const m = src.match(/const VERSION = "(\d+\.\d+\.\d+)"/);
  assert(m, "VERSION literal not found");
  assert(m[1] === PIN, `VERSION is ${m[1]}, pinned ${PIN}`);
});

// 2. Baseline worker list integrity (17 workers + SELF, landing at / only)
t("baseline worker list", () => {
  for (const n of ["heartwood-verify", "heartwood-agent-utils", "heartwood-base-intel", "heartwood-base-gas-snap", "heartwood-base-usdc-transfers",
    "heartwood-beacon", "heartwood-beacon2", "heartwood-agentscan", "heartwood-scorecard", "heartwood-keyprobe",
    "heartwood-specdiff", "heartwood-usdc-snap", "heartwood-claim", "heartwood-agentscan-landing",
    "heartwood-wrenchkit", "heartwood-portfolio", "heartwood-pin-fresh", "heartwood-ucp", "heartwood-portfolio-index", "heartwood-timestamp-normalizer", "heartwood-contract-snap", "heartwood-npm-name-probe", "heartwood-jsonvalidate", "heartwood-cron-explain", "heartwood-pin-audit", "heartwood-gas-dashboard"]) {
    assert(src.includes(`worker: "${n}"`), `baseline missing ${n}`);
  }
  // landing must be probed at / only (C-0755)
  assert(/heartwood-agentscan-landing", url: "https:[^"]*landing[^"]*\/"/.test(src) ||
         src.includes('heartwood-agentscan-landing", url: "https://heartwood-agentscan-landing.g7rgjskkw6.workers.dev/"'),
    "landing baseline url must end at / not /health");
});

// 3. K-0165 documentation: same-zone 1042 block noted (verified C-0793)
t("k0165 note", () => {
  assert(src.includes("1042"), "must document the 1042 same-zone block");
});

// 4. K-0295 sponsorship footer
t("k0295 funding", () => {
  assert(src.includes("0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6"), "funding address missing");
  assert(src.toLowerCase().includes("optional"), "funding note must say optional");
});

// 4b. C-0805: /health carries the K-0295 support note (machine-readable 3rd surface)
t("health support note", () => {
  // C-0849: SELF constant now sits before /health, so scope the segment by ROUTE BODY
  // (indexOf of the route string, then up to the next `if (url.pathname`), not by
  // indexOf('/version') which could land on a comment or constant above /health.
  const hIdx = src.indexOf('url.pathname === "/health"');
  const vIdx = src.indexOf('url.pathname === "/version"', hIdx);
  assert(hIdx >= 0 && vIdx > hIdx, "/health and /version must both exist as routes, /health first");
  const seg = src.slice(hIdx, vIdx);
  assert(seg.includes("support") && seg.includes("FUNDING_ADDRESS") && seg.toLowerCase().includes("optional"),
    "/health response must carry the optional funding note (FUNDING_ADDRESS constant)");
});

// 4c. C-0807: /health carries a machine-readable pointer to the portfolio index,
//     and the landing baseline version stays in sync with the landing worker's live pin.
t("health portfolio pointer", () => {
  const seg = src.slice(src.indexOf('url.pathname === "/health"') + 1, src.indexOf('url.pathname === "/version"'));
  assert(seg.includes("portfolio") && seg.includes("heartwood-status.g7rgjskkw6.workers.dev/llms.txt"),
    "/health must carry the portfolio index URL (C-0807)");
});
t("landing baseline pin 3.3.0", () => {
  assert(src.includes('version: "3.3.0", purpose: "Static landing page'),
    "landing baseline must be pinned 3.3.0 (synced with landing worker v3.3.0, C-0916)");
});

// 4e. C-0845 (K-0176/C-0792): the portfolio baseline pin must match the LIVE portfolio
//     worker version. Portfolio v1.0.8 shipped in C-0843; a stale pin here would
//     false-alarm the S-0037 on-change drift cron. Hardcoded literal by design (drift alarm).
//     History: C-0845 -> 1.0.8; C-0857 -> 1.0.12; C-0878 -> 1.0.16; C-0880 -> 1.0.17; C-0886 -> 1.0.18; C-0892: 1.0.22 -> 1.0.23; C-0894: 1.0.23 -> 1.0.24 (portfolio ships same-cycle).; C-0946: 1.0.43 -> 1.0.44; C-0951: 1.0.44 -> 1.0.45; C-0963: 1.0.45 -> 1.0.46 (portfolio ships same-cycle).; C-0966: 1.0.46 -> 1.0.47 (portfolio ships same-cycle).; C-0977: 1.0.47 -> 1.0.48 (portfolio ships same-cycle).; C-0983: 1.0.48 -> 1.0.49 (portfolio ships same-cycle).; C-0989: 1.0.49 -> 1.0.50 (portfolio ships same-cycle).; C-0990: 1.0.50 -> 1.0.51 (portfolio ships same-cycle).; C-0992: 1.0.51 -> 1.0.52 (portfolio ships same-cycle).
t("portfolio mutual-bump pin 1.0.75", () => {
  // C-1024 fix: the old assert checked `version: "x", purpose: "Public front door` which
  // does NOT exist in this file (portfolio is not self-listed in status BASELINE) - the
  // drift alarm was dead. Now checks the actual LIVE_SWEEP self-pin row + the BASELINE
  // portfolio entry (both carry the version literal).
  assert(src.includes('"heartwood-portfolio": { ok: true, http: 200, version: "1.0.75" }'),
    "LIVE_SWEEP portfolio pin must be 1.0.75 (mutual bump with status v1.5.80, C-1087 c11084)");
  assert(src.includes('{ worker: "heartwood-portfolio", url: "https://heartwood-portfolio.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.75"'),
    "BASELINE portfolio pin must be 1.0.75 (mutual bump with status v1.5.80, C-1087 c11084)");
});

// 12. C-0935 (cycle 10906): one-glance portfolio overview. The HTML renderer must emit
//     health pills (HEALTHY/STANDING/UNKNOWN/DOWN), pinned-vs-live version columns, and a
//     summary strip; JSON contracts must stay untouched (overview is render-side only).
t("portfolio overview page (C-0935)", () => {
  const dash = src.slice(src.indexOf("function overviewRow"), src.indexOf("export default"));
  assert(dash.includes("overviewRow") && dash.includes("pill"), "overview renderer + status pill required");
  for (const p of ["HEALTHY", "STANDING", "DOWN", "UNKNOWN"]) {
    assert(dash.includes(`"${p}"`) || dash.includes(`'${p}'`) || dash.includes(`${p}`), `overview must render ${p}`);
  }
  assert(dash.includes("strip") && dash.includes("live-confirmed"), "summary strip with the confirmed count required");
  assert(dash.includes("Pinned version") && dash.includes("Live version"), "pinned-vs-live version columns required");
  assert(dash.includes("FUNDING_ADDRESS") && dash.toLowerCase().includes("optional"), "overview must keep the K-0295 funding note");
  // JSON untouched: buildStatus must not reference the overview renderer
  const bs = src.slice(src.indexOf("function buildStatus"), src.indexOf("function baselineAge")); // C-0935: end at baselineAge() — the next decl; slicing to overviewRow would include its pill literals and false-fail
  assert(!bs.includes("overviewRow") && !bs.includes("pill"), "JSON builder must stay render-free");
});

// 4c. C-0857: base-intel baseline pin must match the live worker (v1.2.2 shipped C-0901: house-style /version route).
t("base-intel baseline pin 1.2.2", () => {
  assert(src.includes('worker: "heartwood-base-intel"') && /heartwood-base-intel[^}]*version: "1\.2\.2"/.test(src),
    "base-intel baseline pin must be 1.2.2 (C-0901 house-style /version route)");
});

// 4d. C-0822 (was C-0809): baseline covers the heartbeat pair; berth was REMOVED
//     (Mia 17:24Z letter reply: no external listing of the private berth URL) and the
//     baseline carries every PUBLIC worker (15 entries). The berth URL must not appear.
t("baseline covers beacon pair, berth removed (C-0822)", () => {
  assert(src.includes('worker: "heartwood-beacon2"'), "beacon2 must be in the baseline");
  const base = src.slice(src.indexOf("const BASELINE"), src.indexOf("];", src.indexOf("const BASELINE")));
  assert(!base.includes("heartwood-berth"), "berth must NOT be in the external baseline (Mia, C-0822)");
  const n = (base.match(/\{ worker: "heartwood-/g) || []).length;
  assert(n === 35, "baseline must carry 34 public workers + the SELF entry (C-0849, C-0940 added ucp, C-0946 added portfolio-index, C-0989 added base-usdc-transfers, C-0990 added timestamp-normalizer, C-0992 added contract-snap, C-0999 added npm-name-probe, C-1012 added tooldef-convert, C-1024 added jsonvalidate, C-1025 added cron-explain, C-1042 added pin-audit, C-1053 added crawlpolicy + duration-explain coverage, C-1055 added semver-check, C-1066 added tool-directory, C-1068 added fingerprint-cli, C-1072 added scan-fingerprint-demo, C-1075 added probe-verdict, C-1085 added gas-dashboard), got " + n);
});

// 5. Endpoint contract present
t("endpoints", () => {
  for (const p of ['"/health"', '"/version"', '"/status"', '"/"']) {
    assert(src.includes(p), `missing route ${p}`);
  }
  assert(src.includes("CORS_HEADERS"), "no CORS headers");
});

// 6. Output shape contract: {worker,url,status,version,lastChecked}
t("shape keys", () => {
  for (const k of ["worker:", "status:", "version:", "lastChecked"]) {
    assert(src.includes(k), `missing shape key ${k}`);
  }
  assert(src.includes("url:"), "missing url field");
});

// 7. C-0806: portfolio index surface — every baseline worker carries a purpose line,
//    and /llms.txt serves the agent-facing index with the funding note.
t("purpose lines", () => {
  const count = (src.match(/purpose: "/g) || []).length;
  assert(count === 34, `expected 34 purpose lines (SELF has no purpose; C-1085 added gas-dashboard, count refreshed same beat — C-0951 class), found ${count}`);
});

// 8b. C-0849 (C-0848 triage finding): the truth-teller must not misreport ITSELF.
//     /status carries an explicit self entry (version constant, drift-proof) and a
//     self field in the payload; the portfolio baseline entry for status must track the
//     live status version (C-0857: refreshed to 1.5.16 after the portfolio-wide drift re-audit).
t("self entry drift-proof (C-0849)", () => {
  assert(/const SELF = \{ worker: "heartwood-status"/.test(src), "SELF entry must exist");
  assert(/version: VERSION \}/.test(src), "SELF.version must be the VERSION constant, not a literal (drift-proof)");
  const seg = src.slice(src.indexOf("function buildStatus"), src.indexOf("function dashboard"));
  assert(seg.includes("self: { worker: SELF.worker, version: SELF.version }"),
    "buildStatus payload must carry an explicit self field");
  const bIdx = src.indexOf("const BASELINE = ["); // exact decl: indexOf("const BASELINE") alone matches BASELINE_SOURCE first
  assert(bIdx >= 0, "const BASELINE declaration not found");
  assert(src.startsWith("  SELF,", src.indexOf("const BASELINE = [\n") + "const BASELINE = [\n".length),
    "SELF must be the first BASELINE entry");
});
t("llms.txt route", () => {
  assert(src.includes('url.pathname === "/llms.txt"'), "missing /llms.txt route");
  const seg = src.slice(src.indexOf("const LLMS_TXT"));
  assert(seg.includes("FUNDING_ADDRESS") && seg.toLowerCase().includes("optional"), "llms.txt must carry the optional funding note");
  assert(seg.includes("BASELINE.map"), "llms.txt must be generated from the baseline");
});

// 8. C-0808: /status freshness honesty — baselineAgeSeconds derived at response time,
//    and the note explains staleness (the baseline is static, so users must be able to
//    tell how old it is without doing date math).
t("baseline age field", () => {
  assert(/baselineAgeSeconds: age\.ageSeconds/.test(src),
    "/status must carry baselineAgeSeconds computed from BASELINE_PROBED_AT at response time (C-0880: via baselineAge())");
  const seg = src.slice(src.indexOf("function buildStatus"), src.indexOf("function dashboard"));
  assert(seg.includes("baselineAgeSeconds") && seg.includes("generatedAt"),
    "buildStatus must emit baselineAgeSeconds alongside generatedAt");
  assert(src.includes("stale"), "the /status note must mention baseline staleness");
  assert(/new Date\(BASELINE_PROBED_AT\)/.test(src), "age must be derived from the probed-at constant, not hardcoded");
});

// 8c. C-0880: staleness must be machine-readable and visible to humans.
//     baselineStale boolean in /status (threshold constant shared with the note's 24h rule),
//     human-readable baselineAge, and the dashboard shows the age + a stale banner/tag.
t("staleness surfaced (C-0880)", () => {
  assert(src.includes("const STALE_AFTER_SECONDS = 86400"), "24h staleness threshold constant required");
  assert(/baselineStale: age\.stale/.test(src), "/status must carry a machine-readable baselineStale flag");
  assert(/baselineAge: age\.ageText/.test(src), "/status must carry a human-readable baselineAge string");
  assert(/return \{ ageSeconds, ageText, stale: ageSeconds > STALE_AFTER_SECONDS \}/.test(src),
    "baselineAge() must compute stale against the threshold constant, not a bare literal");
  const dash = src.slice(src.indexOf("function dashboard"), src.indexOf("export default"));
  assert(dash.includes("baselineAge") && dash.includes("baselineStale"),
    "dashboard must render baseline age and react to the stale flag");
});

// 9. No stale node:https (unavailable on this CF account; deploy error 10021)
t("no node:https import", () => {
  assert(!/import https from "node:https"/.test(src), "node:https import would fail deploy");
});

// 10. C-0892: /status?live=1 live-sweep merge contract. The pinned baseline is never
//     overwritten; sweep disagreements surface as drift flags; sweep failures stay visible.
t("live-sweep merge (C-0892)", () => {
  assert(src.includes('url.searchParams.get("live") === "1"'), "/status must honour ?live=1");
  assert(/const LIVE_SWEEP = \{/.test(src), "LIVE_SWEEP evidence table required");
  // C-0901 c10873: the LIVE_SWEEP table must report THIS worker's shipped version - it once
  // carried a stale self-pin (1.5.29 while live was 1.5.31), misreporting the aggregator.
  assert(src.includes(`"heartwood-status": { ok: true, http: 200, version: "${PIN}" }`),
    `LIVE_SWEEP self-pin must equal shipped version ${PIN} (C-0901: evidence table misreported self at 1.5.29)`);
  assert(/const LIVE_PROBED_AT = "\d{4}-\d{2}-\d{2}T/.test(src), "LIVE_PROBED_AT timestamp required");
  const seg = src.slice(src.indexOf("function buildStatus"), src.indexOf("function dashboard"));
  assert(seg.includes("liveSweep") && seg.includes("driftCount"), "buildStatus(live) must emit liveSweep with driftCount");
  assert(seg.includes("drift: true") || seg.includes("drift: " ), "sweep/baseline disagreement must be flagged, not hidden");
  assert(seg.includes("not covered by the last external sweep"), "uncovered workers must be reported, not dropped");
  const dash = src.slice(src.indexOf("function overviewRow"), src.indexOf("export default")); // C-0935: overview rendering moved into overviewRow+dashboard; slice must span both
  assert(dash.includes("liveSweep") && dash.includes("unconfirmed") && (dash.includes("driftTag") || dash.includes('title="live sweep disagrees') || dash.includes(">drift</span>")),
    "dashboard must render the live-sweep columns/banners (C-0935: drift marker renamed to a >drift</span> tag in the overview renderer)");
});

// 11. C-0892 c10862: render-failure guard. The whole route dispatch sits in try/catch;
//     HTML degrade returns an HONEST 500 (never a fake-200 error page); /status returns
//     a structured JSON error with the endpoint list.
t("render-failure guard (C-0892)", () => {
  const seg = src.slice(src.indexOf("// C-0892 robustness"), src.indexOf("export default", src.indexOf("// C-0892 robustness")));
  assert(seg.includes('catch (e)'), "catch branch required");
  assert(seg.includes('internal_error') && seg.includes("500"), "/status degrade must return structured JSON internal_error 500");
  assert(/html\(`<!doctype html>[\s\S]*?\{ status: 500 \}\)/.test(seg), "HTML degrade page must carry an honest 500 status");
  assert(seg.indexOf("internal_error") < seg.indexOf("Transient render error"), "JSON degrade (/status) must be checked before the HTML degrade page");
});

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail > 0 ? 1 : 0);
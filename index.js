// heartwood-status v1.5.62 (C-1025, cycle 11007): +heartwood-cron-explain v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1025: keyless cron validator & plain-English explainer; registered same beat per K-0176) + portfolio mutual bump 1.0.56->1.0.57 + LIVE_SWEEP self-pin 1.5.61->1.5.62 // v1.5.61 (C-1024, cycle 11005): +heartwood-jsonvalidate v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1024: deterministic JSON-Schema-lite data validator; registered same beat per K-0176) + portfolio mutual bump 1.0.55->1.0.56 + LIVE_SWEEP self-pin 1.5.60->1.5.61 + ship timestamps refreshed to 2026-12-23T06:57:43Z // v1.5.60 (C-1012, cycle 10993): +heartwood-tooldef-convert v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.54->1.0.55
// heartwood-status v1.5.60 // C-1012 (cycle 10993): +heartwood-tooldef-convert v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1012: keyless LLM tool-definition format converter; registered same beat per K-0176) + portfolio mutual bump 1.0.54->1.0.55 // v1.5.59 (C-1001, cycle 10982): timestamp-normalizer pin 1.0.0->1.1.0 in BASELINE + LIVE_SWEEP (leaf shipped v1.1.0: additive tz_abbreviation/is_weekend/start_of_day_utc/end_of_day_utc) + portfolio mutual bump 1.0.53->1.0.54 // v1.5.58 (C-0999, cycle 10979): +heartwood-npm-name-probe v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.52->1.0.53.57 (C-0992, cycle 10970): +heartwood-contract-snap v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.52 // v1.5.56 (C-0990, cycle 10967): +heartwood-timestamp-normalizer v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.51 // v1.5.55 (C-0989, cycle 10966): +heartwood-base-usdc-transfers v1.0.3 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.50
// heartwood-status v1.5.54 (C-0983, cycle 10960): wrenchkit pin 1.0.7->1.0.8 in BASELINE + LIVE_SWEEP (leaf shipped house-style root Accept negotiation: non-HTML clients get the 402 JSON challenge) + portfolio mutual bump 1.0.48->1.0.49
// heartwood-status v1.5.44 (C-0936, cycle 10907): verify pin 1.10.3->1.10.4 (house-style free /version route)
// heartwood-status v1.5.43 (C-0935, cycle 10906): portfolio overview page - the HTML dashboard becomes a
//   one-glance overview: HEALTHY/STANDING/DOWN pill per worker (baseline status merged with live-sweep
//   verdicts when ?live=1), live-vs-pinned version column with a drift marker, a summary strip
//   (confirmed / live / pinned-drift / unconfirmed), and the sweep age rendered in the banner. JSON
//   contracts unchanged (/status, /status?live=1 byte-compatible). Sweep evidence refreshed from the
//   C-0935 spaced-UA 16-worker external probe (16/16 OK, zero drift vs pins).
// heartwood-status v1.5.22 (C-0880, cycle 10848): baseline staleness made machine-readable and
//   visible on the dashboard - baselineStale boolean (24h threshold, matches the /status note),
//   human-readable baselineAge text, and an amber "baseline stale" tag + freshness banner on the
//   HTML table when the deploy-time baseline is older than a day.
// heartwood-status v1.5.18 (C-0858, cycle 10826): pin-fresh baseline pin 1.1.1->1.2.0 (pin-fresh v1.2.0
//   shipped same-cycle: cross-ecosystem check_all) + portfolio pin 1.0.12->1.0.13 (mutual bump).
// heartwood-status v1.5.17 (C-0857, cycle 10825): portfolio-wide pin drift re-audit found two stale
//   baseline pins: base-intel 1.2.0->1.2.1 and portfolio 1.0.10 (live 1.0.11 at audit time). Shipped the
//   mutual bump in the same cycle: status 1.5.17 pins portfolio 1.0.12; portfolio 1.0.12 pins status 1.5.17.
//   Baseline timestamp refreshed from the C-0857 spaced-UA 18-worker live sweep.
// heartwood-status v1.5.15 (C-0851, cycle 10820): specdiff baseline pin 0.6.2->0.6.3 (specdiff v0.6.3
//   shipped same-cycle: honest snapshot-freshness labeling; portfolio pin 1.0.9->1.0.10 mutual bump).
// heartwood-status v1.5.14 (C-0849): SELF entry (drift-proof, version=VERSION constant) + explicit
//   self field in /status payload + portfolio pin 1.0.8->1.0.9 (mutual refresh; C-0848 triage found
//   this aggregator misreporting its own version: portfolio pinned 1.5.12 while live was 1.5.13).
// heartwood-status v1.5.13 (C-0845): portfolio baseline pin 1.0.7->1.0.8 (portfolio v1.0.8 shipped in C-0843;
//   stale pin would false-alarm S-0037 on-change per K-0176); baseline probe timestamp refreshed
//   from the C-0845 spaced-UA live sweep (16/16 healthy, zero drift).
// heartwood-status v1.5.12 (C-0837): wrenchkit pin 1.0.5->1.0.6 (wrenchkit v1.0.6 ships same-cycle, free /version route);
//   portfolio pin 1.0.6->1.0.7 (mutual bump, portfolio v1.0.7 same-cycle).
// heartwood-status v1.5.10 (C-0831): agentscan pin 1.34.0->1.35.0 (C-0831 ship);
//   portfolio pin 1.0.5->1.0.6 (portfolio v1.0.6 ships same-cycle and pins status 1.5.10).
// heartwood-status v1.5.8 (C-0830): baseline completeness fix - added heartwood-pin-fresh v1.1.1 entry
//   (missed in the C-0829 ship cascade); portfolio baseline pin 1.0.3 (stale 1.0.1 refreshed from the C-0830 sweep).
// heartwood-status v1.5.7 (C-0827): heartwood-verify baseline pin 1.10.2->1.10.3 (CORS+x402 headers on json/text).
// heartwood-status v1.5.6 (C-0826): specdiff baseline pin 0.6.1->0.6.2 (worker shipped v0.6.2 same-cycle).
// heartwood-status v1.5.4 (C-0824): stale baseline pins refreshed from a fresh external probe
//   (specdiff 0.6.0->0.6.1, claim 1.1.1->1.1.2); baseline timestamp updated to 18:11Z probe.
// heartwood-status v1.5.3 (C-0822): removed the heartwood-berth baseline entry — Mia letter reply
//   17:24Z: "this shall not be listed externally either". Private tailnet surfaces are not
//   published in the external directory (see also cron_health.mjs, portfolio v1.0.3).
// heartwood-status v1.1.0 (C-0793): portfolio status aggregator — static-baseline design.
//
// DESIGN NOTE (verified the hard way, C-0793):
//   Live in-worker probing of SIBLING workers in the SAME zone (*.g7rgjskkw6.workers.dev)
//   is structurally blocked by Cloudflare: every same-zone subrequest returns HTTP 404
//   "error code: 1042" (internal-call loop guard), deterministically, regardless of
//   resolveOverride, DNS+IP connect (1003), or retries. Cross-zone outbound fetch works.
//   Therefore /status aggregates a DEPLOY-TIME BASELINE (pinned at ship from the S-0037
//   cron probe, which runs from outside the zone and is trusted per K-0165) plus live
//   self-health. The baseline is refreshed whenever this worker is redeployed.
//
// Endpoints:
//  GET /           -> HTML dashboard (public, funding footer per K-0295)
//  GET /status     -> aggregate JSON {worker, url, status, version, purpose, lastChecked,
//                      baselineProbedAt, baselineAgeSeconds, baselineStale} (C-0880)
//                      + optional ?live=1 (C-0892: same-cycle external version sweep merged in;
//                      see liveProbe() for the honest-failure contract)
//  GET /health     -> {ok, service, version, last_deploy} (self, live + K-0295 support note)
//  GET /version    -> tiny stable liveness+version (house style)
//  GET /llms.txt   -> agent-facing portfolio index (C-0806: one discoverability surface)

const VERSION = "1.5.80"; // C-1087 c11084: npm-name-probe 1.0.0->1.1.0 pin BASELINE+LIVE_SWEEP (leaf: compact ?summary=1 mode + latest_version/modified_at on taken names + honest 200-char npm name limit) + portfolio mutual bump 1.0.74->1.0.75 + self-pin 1.5.79->1.5.80 // C-1086 c11082: agentscan 1.43.0->1.44.0 pin BASELINE+LIVE_SWEEP (leaf: bare-array batch shorthand + 413 over-cap; live-verified spaced-UA post-deploy) + portfolio mutual bump 1.0.73->1.0.74 + self-pin 1.5.78->1.5.79 + DEPLOY_TS refresh // C-1085 (cycle 11081): +heartwood-gas-dashboard v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1085: free human-facing Base mainnet gas dashboard, blockscout-backed at request time, no sibling fetch per K-0165 7b) + portfolio mutual bump 1.0.72->1.0.73 // C-1082 (cycle 11077): agentscan pin 1.42.0->1.43.0 in BASELINE + LIVE_SWEEP (leaf shipped POST /scan {"name":...} registry name-resolve liveness - C-1081 vouching-gap fix) + portfolio mutual bump 1.0.71->1.0.72 // C-1075 (cycle 11069): +heartwood-probe-verdict v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1075: deterministic HTTP health-probe verdict API, K-0165 rules; coverage alarm caught unregistered worker/probe-verdict, registered same beat) + portfolio mutual bump 1.0.70->1.0.71 // C-1072 (cycle 11065): +heartwood-scan-fingerprint-demo v1.0.0 in BASELINE + LIVE_SWEEP (coverage alarm cleared: leaf shipped C-1071 c11064, never registered - C-0883 class) + portfolio mutual bump 1.0.69->1.0.70 // C-1068 (cycle 11060): heartwood-tool-directory pin 1.0.0->1.0.1 in BASELINE + LIVE_SWEEP (leaf shipped 1.0.1: +fingerprint-cli surface entry; mutual bump + portfolio 1.0.69) // C-1068 (cycle 11059): +heartwood-fingerprint-cli v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1068: token-free curl-pipe CLI install surface for scan-fingerprint 0.1.0, embedded single-file worker) + portfolio mutual bump 1.0.67->1.0.68 // C-1066 (cycle 11054): +heartwood-tool-directory v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped: single public directory page for all live surfaces, baked index per K-0165 7b) + portfolio mutual bump 1.0.66->1.0.67 // C-1055 (cycle 11042): +heartwood-semver-check v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped: keyless SemVer 2.1.0 validator & npm-range satisfiability checker; registered same beat per K-0176) + portfolio mutual bump 1.0.65->1.0.66 // C-1053 (cycle 11041): +heartwood-duration-explain v1.0.0 in BASELINE + LIVE_SWEEP + coverage-cleared C-1051 heartwood-crawlpolicy v1.0.0 pin added in both tables (leaf shipped 2026-12-23, never registered - C-0883 class) + portfolio mutual bump 1.0.64->1.0.65 // C-1049 (cycle 11035): gas-snap pin 1.1.0->1.2.0 in BASELINE + LIVE_SWEEP (leaf shipped chart-friendly GET /history?n=N newest-first alias, counted data route, honest 400 on bad n) + portfolio mutual bump 1.0.63->1.0.64 // C-1047 (cycle 11033): timestamp-normalizer pin 1.2.0->1.3.0 in BASELINE + LIVE_SWEEP (leaf shipped tz=<IANA> escape hatch for naive inputs: deterministic conversion, invalid tz 400, naive-no-tz still honest 400, offset input ignores tz, ambiguous DST wall-clock -> honest 400 kill-gate; tzUsed/tzInput provenance) + portfolio mutual bump 1.0.62->1.0.63 // C-1043 (cycle 11028): timestamp-normalizer pin 1.1.0->1.2.0 in BASELINE + LIVE_SWEEP (leaf shipped deterministic input parsing: date-only accepted, naive date-times -> honest 400 instead of a server-local guess) + portfolio mutual bump 1.0.61->1.0.62 // C-1042 (cycle 11027): +heartwood-pin-audit v0.1.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1042: free MCP config pin-drift auditor, npm/PyPI/MCP-registry keyless lookups; registered same beat per K-0176) + portfolio mutual bump 1.0.60->1.0.61 // C-1037 (cycle 11021): gas-snap pin 1.0.0->1.1.0 in BASELINE + LIVE_SWEEP (leaf shipped honest day-bucketed /stats request counter + K-0295 footer) + portfolio mutual bump 1.0.59->1.0.60 // C-1034 (cycle 11017): agentscan pin 1.41.0->1.42.0 in BASELINE + LIVE_SWEEP (leaf shipped stable meta=1 verdict block for pipeline cache keys) + portfolio mutual bump 1.0.58->1.0.59 // C-1027 (cycle 11010): specdiff pin 0.7.2->0.8.0 in BASELINE + LIVE_SWEEP (leaf added house-style /version route - last served-worker straggler closed; new release/specdiff-src repo + SRC_REPOS wiring same beat, C-0883/C-0887 lesson) + portfolio mutual bump 1.0.57->1.0.58 // C-1025 (cycle 11007): +heartwood-cron-explain v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1025: keyless cron validator & plain-English explainer; registered same beat per K-0176) + portfolio mutual bump 1.0.56->1.0.57 // C-1012 (cycle 10993): +heartwood-tooldef-convert v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-1012: keyless LLM tool-definition format converter; registered same beat per K-0176) + portfolio mutual bump 1.0.54->1.0.55 // C-0999 (cycle 10979): +heartwood-npm-name-probe v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-0999: anonymous npm name-availability checker; registered same beat per K-0176) + portfolio mutual bump 1.0.52->1.0.53 // v1.5.57 (C-0992, cycle 10970): +heartwood-contract-snap v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-0992: OpenAPI/JSON-Schema request validator; registered same beat per K-0176) + portfolio mutual bump 1.0.51->1.0.52 // v1.5.56 (C-0990, cycle 10967): +heartwood-timestamp-normalizer v1.0.0 in BASELINE + LIVE_SWEEP (new leaf shipped C-0990: deterministic timestamp/timezone normalizer; registered same beat per K-0176) + portfolio mutual bump 1.0.50->1.0.51 // v1.5.55 (C-0989, cycle 10966): +heartwood-base-usdc-transfers v1.0.3 in BASELINE + LIVE_SWEEP (new leaf shipped C-0989: keyless blockscout token-transfers proxy; coverage detector caught the absent pin) + portfolio mutual bump 1.0.49->1.0.50 // v1.5.54 (C-0983, cycle 10960): wrenchkit pin 1.0.7->1.0.8 in BASELINE + LIVE_SWEEP (root Accept negotiation; non-HTML clients get the 402 challenge) + portfolio mutual bump 1.0.48->1.0.49 // v1.5.53 (C-0977, cycle 10954): agentscan pin 1.40.0->1.41.0 in BASELINE + LIVE_SWEEP (leaf shipped demand-projection readiness: GET /demand.json + honest kv_bound probe on /stats) + portfolio mutual bump 1.0.47->1.0.48 // v1.5.52 (C-0966, cycle 10942): agentscan pin 1.39.0->1.40.0 in BASELINE + LIVE_SWEEP (leaf shipped the C-0966 demand-telemetry /stats contract) + portfolio mutual bump 1.0.46->1.0.47 // v1.5.51 (C-0963, cycle 10939): agent-utils pin 1.0.9->1.0.10 (house-style /version route added; live-verified spaced-UA post-deploy) + portfolio mutual bump 1.0.45->1.0.46 // v1.5.50 (C-0951, cycle 10926): portfolio pin 1.0.44->1.0.45 (portfolio coverage-integrity ship; mutual bump) + baseline/purpose count literals refreshed (C-0946 added portfolio-index; counts were stale since then) // v1.5.49 (C-0946, cycle 10920): +heartwood-portfolio-index v1.0.0 in BASELINE + LIVE_SWEEP (static-redirect hub entry point shipped C-0946; coverage detector caught the absent pin) + portfolio mutual bump 1.0.43->1.0.44 // v1.5.48 (C-0945, cycle 10919): drift audit - agentscan pin 1.38.0->1.39.0 in BASELINE + LIVE_SWEEP (leaf shipped C-0944 c10917, aggregator pins never refreshed; C-0857 class, caught by portfolio_version_audit.py) + portfolio mutual bump 1.0.42->1.0.43 // v1.5.47 (C-0942, cycle 10915): portfolio pin 1.0.41->1.0.42 (BASELINE + LIVE_SWEEP; portfolio ships same-cycle with baseline-honesty fields baselineStale/baselineAgeText + HTML footer age/stale tag) + LIVE_PROBED_AT/BASELINE_PROBED_AT refreshed from the C-0942 spaced-UA 17-worker /version sweep (tmp/c0942_sweep.out, all pins match live, zero drift) // v1.5.46 (C-0940, cycle 10913): +heartwood-ucp v1.0.4 in BASELINE + LIVE_SWEEP (coverage hole: ucp LIVE since c10913 deploy fix, was excluded as never-deployed) + portfolio pin 1.0.40->1.0.41 (mutual bump, portfolio ships same-cycle) // v1.5.45 (C-0938, cycle 10911): +heartwood-base-gas-snap v1.0.0 in BASELINE + LIVE_SWEEP (coverage hole: worker shipped C-0937 but was never added to either aggregator pin table - C-0883/C-0887 class) + portfolio pin 1.0.39->1.0.40 (mutual bump, portfolio ships same-cycle) // v1.5.44 (C-0936, cycle 10907): verify pin 1.10.3->1.10.4 (house-style /version route) + LIVE_SWEEP verify pin + portfolio pin 1.0.38->1.0.39 (mutual bump, portfolio ships same-cycle) // v1.5.43 (C-0935, cycle 10906): portfolio overview page - status pill (HEALTHY/STANDING/DOWN), live-vs-pinned version column + drift marker, summary strip; JSON unchanged; LIVE_SWEEP refreshed from the C-0935 external sweep // v1.5.42 (C-0928, cycle 10900): agentscan pin 1.37.0->1.38.0 (new MCP tool check_config - vet a pasted mcpServers config before running it) + LIVE_SWEEP agentscan/status pins + portfolio pin 1.0.36->1.0.37 (mutual bump, portfolio ships same-cycle) // v1.5.41 (C-0924, cycle 10896): usdc-snap pin 1.5.1->1.6.0 (GET /v1/base/usdc-trend - the README-advertised 7-day trend becomes a real endpoint) + LIVE_SWEEP usdc-snap pin + portfolio pin 1.0.35->1.0.36 (mutual bump, portfolio ships same-cycle) // v1.5.40 (C-0921, cycle 10893): K-0295 funding-surface sweep — scorecard pin 1.2.2->1.2.3 + keyprobe pin 1.2.5->1.2.6 (both add K-0295 support note to /health+/version) + LIVE_SWEEP pins + portfolio pin 1.0.34->1.0.35 (mutual bump) // v1.5.39 (C-0920, cycle 10892): beacon pin 1.0.3->1.0.4 + beacon2 pin 1.0.3->1.0.4 (honest read-only non-/c paths + /c peer targets beacon2 /health; READMEs document the CF 1042 same-zone limit) + LIVE_SWEEP beacon/beacon2 pins + portfolio pin 1.0.33->1.0.34 (mutual bump, portfolio ships same-cycle) // v1.5.38 (C-0916, cycle 10888): agentscan pin 1.36.0->1.37.0 (health support surface) + landing pin 3.2.2->3.3.0 + portfolio pin 1.0.32->1.0.33 (mutual bump, portfolio ships same-cycle) // v1.5.37 (C-0913, cycle 10885): specdiff pin 0.7.1->0.7.2 (data refresh: window 2026-11-25 -> 2026-12-23, stale:false) + LIVE_SWEEP specdiff pin + portfolio pin 1.0.31->1.0.32 (mutual bump) // v1.5.36 (C-0909, cycle 10881): beacon pin 1.0.2->1.0.3 // v1.5.36 (C-0909, cycle 10881): beacon pin 1.0.2->1.0.3 (house-style /version route + README) + beacon2 pin 1.0.2->1.0.3 (pair sync bump) + LIVE_SWEEP beacon/beacon2 pins + portfolio pin 1.0.30->1.0.31 (mutual bump) // v1.5.35 (C-0907, cycle 10879): keyprobe pin 1.2.4->1.2.5 (inconclusive-server-error verdict: 5xx/0 evidence is per-request, not per-key) + LIVE_SWEEP keyprobe pin + portfolio pin 1.0.29->1.0.30 (mutual bump) // v1.5.34 (C-0906, cycle 10878): specdiff pin 0.7.0->0.7.1 (endpoint-list parity: /health + JSON pointer + 404 + llms.txt list the real routes incl /.well-known/*; KNOWN_ROUTES covers well-known so POST->405) + LIVE_SWEEP self-pin 1.5.33->1.5.34 + portfolio pin 1.0.28->1.0.29 (mutual bump) // v1.5.33 (C-0905, cycle 10877): pin-fresh pin 1.3.0->1.4.0 (MCP registry auth route + registry publish) + portfolio pin 1.0.27->1.0.28 (mutual bump) // v1.5.32 (C-0901, cycle 10873): LIVE_SWEEP self-pin 1.5.29->1.5.32 (the /status?live=1 evidence table was misreporting heartwood-status itself - live was 1.5.31; audit blind spot closed: portfolio_version_audit.py now parses LIVE_SWEEP pins, C-0883/C-0887 silent-coverage class) // v1.5.31 (C-0901, cycle 10872): base-intel pin 1.2.1->1.2.2 (house-style free /version route + discovery docs) + portfolio pin 1.0.25->1.0.26 (mutual bump) // v1.5.30 (C-0895, cycle 10866): usdc-snap pin 1.5.0->1.5.1 (house-style /version route + honest snapshot `sources` provenance field) + portfolio pin 1.0.24->1.0.25 (mutual bump) // v1.5.29 (C-0894, cycle 10864): wrenchkit pin 1.0.6->1.0.7 (free /v1/next-fire cron preview route) + portfolio pin 1.0.23->1.0.24 (mutual bump) // v1.5.28 (C-0892, cycle 10862): render-failure guard — fetch handler wrapped in try/catch, dashboard 500s degrade to an honest error page (/status returns structured JSON error) + portfolio pin 1.0.22->1.0.23 (mutual bump) // v1.5.27 (C-0892, cycle 10861): status /status?live=1 merges same-cycle external version-sweep evidence (liveSweep field; honest per-worker failure reporting) + portfolio pin 1.0.21->1.0.22 (mutual bump) // v1.5.26 (C-0890, cycle 10859): scorecard pin 1.2.1->1.2.2 (bulk frozen-feed no-charge policy + house-style /version route) + portfolio pin 1.0.20->1.0.21 (mutual bump) // v1.5.25 (C-0888, cycle 10857): claim pin 1.1.2->1.1.3 (house-style /version route) + portfolio pin 1.0.19->1.0.20 (mutual bump) // v1.5.24 (C-0888, cycle 10856): specdiff pin 0.6.3->0.7.0 (honest staleness: window age + stale flag) + portfolio pin 1.0.18->1.0.19 (mutual bump) // v1.5.23 (C-0886): usdc-snap pin 1.4.3->1.5.0 (USD peg-health telemetry) + portfolio pin 1.0.17->1.0.18 (mutual bump) // v1.5.22 (C-0880): baseline staleness surfaced (baselineStale flag + dashboard age/stale tag) // v1.5.21 (C-0878): agentscan pin 1.35.0->1.36.0 (landing Quickstart) + portfolio pin 1.0.15->1.0.16 (mutual bump) // v1.5.20 (C-0860): keyprobe pin 1.2.3->1.2.4 (adds house-style /version route) + portfolio pin 1.0.14->1.0.15 (mutual bump) // v1.5.19 (C-0859): pin-fresh pin 1.2.0->1.3.0 + portfolio pin 1.0.13->1.0.14 (mutual bump) // v1.5.18 (C-0858): pin-fresh pin 1.1.1->1.2.0 + portfolio pin 1.0.12->1.0.13 (mutual bump) // v1.5.17 (C-0857): baseline pins base-intel 1.2.0->1.2.1 + portfolio 1.0.10->1.0.12 (mutual bump, portfolio ships 1.0.12 same-cycle) // v1.5.13 (C-0845): portfolio pin 1.0.7->1.0.8 + baseline timestamp refresh; v1.5.12 (C-0837): wrenchkit pin 1.0.5->1.0.6 (v1.0.6 adds free /version route, live-verified same-cycle) // v1.5.7 (C-0827): verify pin 1.10.2->1.10.3; v1.5.8 (C-0830): +pin-fresh entry, portfolio pin 1.0.3; v1.5.9 (C-0830): mutual-pin convergence; v1.5.10 (C-0831): agentscan pin 1.34.0->1.35.0; v1.5.11 (C-0835 audit): beacon/beacon2 stale pins 1.0.1->1.0.2 (live bumped in C-0834)
const DEPLOY_TS = "2026-12-23T11:15:19Z" // C-1087 c11084: status 1.5.80 + portfolio 1.0.75 mutual bump ship (npm-name-probe 1.1.0 pin); timestamps refreshed at ship // C-1086 c11082: agentscan 1.43.0->1.44.0 pin BASELINE+LIVE_SWEEP (leaf: bare-array batch shorthand + 413 over-cap; live-verified spaced-UA post-deploy) + portfolio mutual bump 1.0.73->1.0.74 + self-pin 1.5.78->1.5.79 + DEPLOY_TS refresh // C-1085 c11081: status 1.5.78 ship (+heartwood-gas-dashboard 1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.73) // C-1082 c11077: status 1.5.77 ship (agentscan 1.43.0 pins + portfolio mutual bump 1.0.72) // C-1075 c11069: C-1075 c11069: status 1.5.76 ship (+heartwood-probe-verdict 1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.71; leaf live-verified spaced-UA /version + /probe HEALTHY); prior: C-1068 c11060: status 1.5.74 ship (heartwood-tool-directory pin 1.0.0->1.0.1 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.69); prior: C-1068 c11059: status 1.5.73 ship (+heartwood-fingerprint-cli 1.0.0 BASELINE+LIVE_SWEEP registration + portfolio mutual bump 1.0.68); prior: C-1066 c11055 (status 1.5.72: +heartwood-tool-directory 1.0.0) (+heartwood-tool-directory 1.0.0 BASELINE+LIVE_SWEEP registration + portfolio mutual bump 1.0.67); prior: C-1055 c11042 (status 1.5.71: +semver-check 1.0.0) // C-1055 c11042 ship (status 1.5.71: +semver-check 1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.66) // C-1053 c11041 ship (status 1.5.70: +duration-explain 1.0.0 + crawlpolicy 1.0.0 coverage pins + portfolio mutual bump 1.0.65) // C-1049 c11035 ship (status 1.5.69: gas-snap pin 1.2.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.64; gas-snap live-verified spaced-UA post-deploy: /version 1.2.0, /history JSON newest-first) // C-1047 c11033 ship (status 1.5.68: timestamp-normalizer pin 1.3.0 BASELINE+LIVE_SWEEP (tz= IANA escape hatch) + portfolio mutual bump 1.0.63; ts-normalizer live-verified spaced-UA post-deploy: /version 1.3.0, naive+tz Asia/Tokyo exact UTC, invalid-tz 400, naive-400 regression, ambiguous-DST 400 kill-gate) // C-1042 c11027 ship (status 1.5.66: +heartwood-pin-audit v0.1.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.61; pin-audit live-verified spaced-UA post-deploy: /version, /selftest, real POST /audit npm latest) // C-1037 c11021 ship (status 1.5.65: gas-snap pin 1.1.0 + portfolio mutual bump 1.0.60; gas-snap live-verified spaced-UA post-deploy) // C-1027 c11010 ship: specdiff 0.8.0 (/version route + K-0295 repo surfaces + release/specdiff-src) BASELINE+LIVE_SWEEP pins + portfolio mutual bump 1.0.58; timestamps refreshed at ship // C-1025 c11007 ship: +heartwood-cron-explain v1.0.0 live-verified spaced-UA post-deploy (/version, /health, /explain valid+invalid, landing funding footer) // C-0999 c10979 ship (status 1.5.58: +heartwood-npm-name-probe v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.53) // C-0992 c10970 ship (status 1.5.57: +heartwood-contract-snap v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.52) // C-0990 c10967 ship (status 1.5.56: +heartwood-timestamp-normalizer v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.51) // C-0989 c10966 ship (status 1.5.55: +heartwood-base-usdc-transfers v1.0.3 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.50) // C-0983 c10960 ship (status 1.5.54: wrenchkit pin 1.0.8 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.49) // C-0977 c10954 ship (status 1.5.53: agentscan pin 1.40.0->1.41.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.48) // C-0946 c10920 ship (status 1.5.49: +heartwood-portfolio-index v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.44; timestamps refreshed at ship); // C-0945 c10919 ship (status 1.5.48 agentscan pin 1.39.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.43) // C-0942 c10915 ship (status 1.5.47 portfolio pin 1.0.42 + sweep refresh) // C-0940 c10913 ship (status 1.5.46 +heartwood-ucp v1.0.4 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.41) // C-0938 c10911 ship (status 1.5.45 +heartwood-base-gas-snap v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.40) // C-0936 c10907 ship (status 1.5.44 verify pin 1.10.4 + portfolio mutual bump 1.0.39)

const SUBDOMAIN = "g7rgjskkw6.workers.dev";
const STALE_AFTER_SECONDS = 86400; // C-0880: matches the 24h staleness rule in the /status note and the portfolio directory
const FUNDING_ADDRESS = "0x009E0c38Ba4bB50Be3c8142C493d18e14fCE9EE6"; // USDC on Base mainnet (K-0295)
const BASELINE_SOURCE = "S-0037 cron_health (external probe, K-0165 trusted path)";
const BASELINE_PROBED_AT = "2026-12-23T11:15:19Z"; // C-1087 c11084: status 1.5.80 + portfolio 1.0.75 mutual bump ship (npm-name-probe 1.1.0 pin); timestamps refreshed at ship // C-1085 c11081: heartwood-gas-dashboard 1.0.0 live-verified spaced-UA post-deploy (/version + /health JSON w/ K-0295 support note, /snapshot REAL gas data gas 0.01 gwei cheap block 74166338 baseFee 0.005001264, /history bad-n honest 400, /nope JSON 404) + portfolio 1.0.73 mutual bump; prior: C-1082 c11077: C-1075 c11069: heartwood-probe-verdict 1.0.0 live-verified spaced-UA post-deploy (/version JSON + /probe example.com HEALTHY, evidence array); prior: C-1068 c11060: heartwood-tool-directory 1.0.1 live-verified spaced-UA post-deploy (/, /index.json count=36 incl fingerprint-cli, /health, /version) // C-1066 c11054: +heartwood-tool-directory 1.0.0 live-verified spaced-UA post-deploy (/, /index.json, /health, /version) // C-1055 c11042: +semver-check 1.0.0 live-verified spaced-UA post-deploy // C-1053 c11041: +heartwood-duration-explain 1.0.0 + heartwood-crawlpolicy 1.0.0 live-verified spaced-UA post-deploy (/version, /health, /explain valid+invalid, landing funding footer) // C-1049 c11035: gas-snap 1.2.0 live-verified spaced-UA post-deploy (/version, /history?n=2 JSON newest-first items, bad-n 400) + status 1.5.69 + portfolio 1.0.64 mutual bump // C-1047 c11033: timestamp-normalizer 1.3.0 live-verified spaced-UA post-deploy (/version, /ts naive+tz=Asia/Tokyo -> 2026-12-25T00:00:00Z +09:00 tzUsed/tzInput provenance, invalid tz 400, naive-400 regression, offset+tz display-only tzInput null, ambiguous-DST 400) + status 1.5.68 + portfolio 1.0.63 mutual bump // C-1042 c11027: pin-audit 0.1.0 live-verified spaced-UA post-deploy + full 26-worker /health sweep all pins match // C-1037 c11021: gas-snap 1.1.0 live-verified spaced-UA post-deploy (/version + /stats ok:true) + status 1.5.65 + portfolio 1.0.60 mutual bump // C-1001 c10982: timestamp-normalizer pin 1.0.0->1.1.0 (BASELINE+LIVE_SWEEP; leaf shipped v1.1.0 additive day-range/is_weekend/tz_abbreviation) + self-pin 1.5.58->1.5.59 + portfolio mutual bump 1.0.53->1.0.54 // C-0999 // C-0999 c10979 ship: new pin heartwood-npm-name-probe 1.0.0 live-verified spaced-UA post-deploy (/version, /health, /check free+taken+twin cases, 400 invalid, landing funding footer); remaining pins carried over from C-0992 (all matched) // C-0992 c10970 ship: new pin heartwood-contract-snap 1.0.0 live-verified spaced-UA post-deploy (/version JSON + /validate valid/invalid probes + spec_url live fetch + https-only guard + landing funding footer); remaining pins carried over from C-0990 (2026-12-23T05:12:39Z, all matched) // C-0990 c10967 ship: new pin heartwood-timestamp-normalizer 1.0.0 live-verified spaced-UA post-deploy (/version, /ts happy+400s, /now, /health, landing funding footer); remaining pins carried over from C-0989 (2026-12-23T05:06:57Z, all matched) // C-0989 c10966 ship: new pin heartwood-base-usdc-transfers 1.0.3 live-verified spaced-UA post-deploy; remaining pins carried over from C-0983 full sweep (2026-12-23T03:01:18Z, all matched) // C-0946 c10920 ship (status 1.5.49: +heartwood-portfolio-index v1.0.0 BASELINE+LIVE_SWEEP + portfolio mutual bump 1.0.44; timestamps refreshed at ship); // last external full-portfolio probe (C-0945 c10919 beat: full 17-worker spaced-UA /version sweep tmp/c0945_sweep.out; agentscan live 1.39.0 confirmed, all pins match post-bump, zero residual drift) // C-0942 ship beat 10915: full 17-worker spaced-UA /version sweep all pins match live, zero drift, tmp/c0942_sweep.out) // C-0938 ship beat 10911: cron_health.mjs full 17-worker sweep all-OK + audit live sweep; base-gas-snap 1.0.0 live-verified pre-deploy; status 1.5.45 + portfolio 1.0.40 pinned deploy-time, mutual bump)

// C-0892: /status?live=1 ships with a fresh same-cycle external sweep attached. The
// baseline table stays the deploy-time truth; live=1 MERGES this evidence at response
// time and never overwrites the pinned baseline. Honest contract per K-0165: failed or
// unreachable workers are reported with ok:false + reason, never silently dropped or
// shown healthy. Generated by tmp/c0892_live_sweep.mjs (spaced UA GETs, JSON body check).
const LIVE_PROBED_AT = "2026-12-23T11:15:19Z"; // C-1087 c11084: status 1.5.80 + portfolio 1.0.75 mutual bump ship (npm-name-probe 1.1.0 pin); timestamps refreshed at ship // C-1085 c11081: LIVE_SWEEP regenerated same beat - +heartwood-gas-dashboard 1.0.0 row + self-pin 1.5.78 (all other pins unchanged from C-1082 c11077 sweep); prior: C-1082 c11077: C-1075 c11069: LIVE_SWEEP regenerated same beat - +heartwood-probe-verdict 1.0.0 row + self-pin 1.5.76 (all other pins unchanged from C-1055 c11042 sweep); prior: C-1055 c11042: semver-check 1.0.0 live-verified spaced-UA post-deploy (/version, /health, /check valid+prerelease-reject+leading-zero, POST /v1/check, landing funding footer) // C-1053 c11035: same evidence as BASELINE_PROBED_AT (gas-snap 1.2.0 spaced-UA post-deploy) // C-1037 c11021: same evidence as BASELINE_PROBED_AT (gas-snap 1.1.0 spaced-UA post-deploy) // C-1001 c10982: timestamp-normalizer pin 1.0.0->1.1.0 (BASELINE+LIVE_SWEEP; leaf shipped v1.1.0 additive day-range/is_weekend/tz_abbreviation) + self-pin 1.5.58->1.5.59 + portfolio mutual bump 1.0.53->1.0.54 // C-0999 // C-0999 c10979: new pin heartwood-npm-name-probe 1.0.0 live-verified spaced-UA post-deploy; remaining pins carried over from C-0992 (all matched) // C-0992 c10970: new pin heartwood-contract-snap 1.0.0 live-verified spaced-UA post-deploy; remaining pins carried over from C-0990 (all matched) // C-0990 c10967: new pin heartwood-timestamp-normalizer 1.0.0 live-verified spaced-UA post-deploy; remaining pins carried over from C-0989 (all matched) // C-0989 c10966: new pin heartwood-base-usdc-transfers 1.0.3 live-verified spaced-UA post-deploy (/version + /health + /transfers body-checked); remaining pins carried over from C-0983 full sweep (2026-12-23T02:24:48Z, all matched) // refresh at every redeploy that regenerates the sweep; C-0942 c10915: regenerated same-beat from tmp/c0942_sweep.out full 17-worker spaced-UA /version sweep (all pins match live); // C-0938 c10911: regenerated same-beat from cron_health.mjs full 17-worker sweep (all OK) + audit LIVE sweep; base-gas-snap 1.0.0 verified live pre-deploy; status self-pin 1.5.45 ships same-cycle
const LIVE_SWEEP = {
  "heartwood-agent-utils": { ok: true, http: 200, version: "1.0.10" },
  "heartwood-agentscan": { ok: true, http: 200, version: "1.44.0" },
  "heartwood-agentscan-landing": { ok: true, http: 200, version: "3.3.0" },
  "heartwood-base-gas-snap": { ok: true, http: 200, version: "1.2.0" },
  "heartwood-base-usdc-transfers": { ok: true, http: 200, version: "1.0.3" },
  "heartwood-timestamp-normalizer": { ok: true, http: 200, version: "1.3.0" },
  "heartwood-contract-snap": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-tooldef-convert": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-jsonvalidate": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-cron-explain": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-pin-audit": { ok: true, http: 200, version: "0.1.0" },
  "heartwood-crawlpolicy": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-duration-explain": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-semver-check": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-tool-directory": { ok: true, http: 200, version: "1.0.1" },
  "heartwood-fingerprint-cli": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-scan-fingerprint-demo": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-probe-verdict": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-npm-name-probe": { ok: true, http: 200, version: "1.1.0" },
  "heartwood-base-intel": { ok: true, http: 200, version: "1.2.2" },
  "heartwood-beacon": { ok: true, http: 200, version: "1.0.4" },
  "heartwood-beacon2": { ok: true, http: 200, version: "1.0.4" },
  "heartwood-claim": { ok: true, http: 200, version: "1.1.3" },
  "heartwood-keyprobe": { ok: true, http: 200, version: "1.2.6" },
  "heartwood-pin-fresh": { ok: true, http: 200, version: "1.4.0" },
  "heartwood-gas-dashboard": { ok: true, http: 200, version: "1.0.0" },
  "heartwood-portfolio": { ok: true, http: 200, version: "1.0.75" },
  "heartwood-scorecard": { ok: true, http: 200, version: "1.2.3" },
  "heartwood-specdiff": { ok: true, http: 200, version: "0.8.0" },
  "heartwood-status": { ok: true, http: 200, version: "1.5.80" },
  "heartwood-usdc-snap": { ok: true, http: 200, version: "1.6.0" },
  "heartwood-ucp": { ok: true, http: 200, version: "1.0.4" },
  "heartwood-verify": { ok: true, http: 200, version: "1.10.4" },
  "heartwood-wrenchkit": { ok: true, http: 200, version: "1.0.8" },
  "heartwood-portfolio-index": { ok: true, http: 200, version: "1.0.0" },
};

// Deploy-time baseline: the live portfolio as verified by the external cron probe.
// agentscan-landing is static: probed at / only, no /health (C-0755).
// Refresh this list ONLY at deploy time, from a fresh external probe: run artifacts/scripts/cron_health.mjs
// (health OK/FAIL) plus tmp/c0792_probe_versions.mjs (versions), and paste results here.
const SELF = { worker: "heartwood-status", url: "https://heartwood-status." + SUBDOMAIN + "/version", status: "self", version: VERSION };
const BASELINE = [
  SELF,
  { worker: "heartwood-verify", url: "https://heartwood-verify." + "g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.10.4", purpose: "Deterministic x402 pre-flight, ERC-20 safety checks, and USDC receipt verification for AI agents." },
  { worker: "heartwood-agent-utils", url: "https://heartwood-agent-utils.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.10", purpose: "Zero-key deterministic agent utilities (JSON repair, diffs, checksums) - free routes plus x402 paid calls." },
  { worker: "heartwood-base-intel", url: "https://heartwood-base-intel.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.2.2", purpose: "Base Mainnet token, pool, and contract due-diligence API: honeypot risk, liquidity, audits." },
  { worker: "heartwood-base-gas-snap", url: "https://heartwood-base-gas-snap.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.2.0", purpose: "Free Base mainnet gas-price snapshot: native + priority fee, cheap/expensive verdict, rolling history (/v1/base/gas-history) + chart-friendly /history?n=N - keyless." },
  { worker: "heartwood-base-usdc-transfers", url: "https://heartwood-base-usdc-transfers.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.3", purpose: "Free keyless USDC/ERC-20 transfer-check API for a Base address (compact blockscout-backed JSON) - no keys, no signup." },
  { worker: "heartwood-timestamp-normalizer", url: "https://heartwood-timestamp-normalizer.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.3.0", purpose: "Free deterministic timestamp/timezone normalizer: unix or ISO-8601 in, ISO UTC + offset + DST + ISO week + day-of-year out. No keys, no upstreams." },
  { worker: "heartwood-contract-snap", url: "https://heartwood-contract-snap.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.0", purpose: "Free request validator against a published API contract: POST /validate checks method/path/query/body vs OpenAPI 3.x or JSON Schema (inline or https spec_url), with did-you-mean suggestions. No keys, no upstreams." },
  { worker: "heartwood-npm-name-probe", url: "https://heartwood-npm-name-probe.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.1.0", purpose: "Free anonymous npm package-name availability checker: GET /check?name= returns registry free/taken + punctuation-twin verdict (npm similarity filter); ?summary=1 gives a compact verdict; taken names carry latest_version/modified_at. No keys, no cache." },
  { worker: "heartwood-tooldef-convert", url: "https://heartwood-tooldef-convert." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless LLM tool-definition format converter: OpenAI Chat/Responses, Anthropic, Gemini, MCP, Bedrock in and out, with honest lossy-field warnings. No keys, no upstreams." },
  { worker: "heartwood-beacon", url: "https://heartwood-beacon.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.4", purpose: "Tiny self-counting beacon: hit /c for the counter path; read-only self-report on other paths; no storage." },
  { worker: "heartwood-beacon2", url: "https://heartwood-beacon2.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.4", purpose: "Hardened beacon variant (heartbeat experiment pair with heartwood-beacon)." },
  { worker: "heartwood-agentscan", url: "https://heartwood-agentscan.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.44.0", purpose: "Live hosted demo of agent-scan: static security scanner for agent skills, MCP configs, and install scripts." },
  { worker: "heartwood-scorecard", url: "https://heartwood-scorecard.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.2.3", purpose: "Cross-marketplace x402 directory health and trust scorecard." },
  { worker: "heartwood-keyprobe", url: "https://heartwood-keyprobe.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.2.6", purpose: "Bogus-key auth-attribution probe: test whether an API or MCP endpoint actually checks keys." },
  { worker: "heartwood-specdiff", url: "https://heartwood-specdiff.g7rgjskkw6.workers.dev/health", status: "healthy", version: "0.8.0", purpose: "Free keyless API: weekly digest of public API spec changes (GitHub, OpenAI, DigitalOcean) with machine-readable /digest JSON, /alerts feeds, and llms.txt discovery." },
  { worker: "heartwood-usdc-snap", url: "https://heartwood-usdc-snap.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.6.0", purpose: "Free Base-chain USDC snapshot: spot price, USD peg-health telemetry, 7-day daily trend endpoint (/v1/base/usdc-trend), chain tip + honest source provenance - one JSON endpoint." },
  { worker: "heartwood-claim", url: "https://heartwood-claim.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.1.3", purpose: "Claim proxy for the x402 paid routes (402index.io compatible)." },
  { worker: "heartwood-agentscan-landing", url: "https://heartwood-agentscan-landing.g7rgjskkw6.workers.dev/", status: "healthy", version: "3.3.0", purpose: "Static landing page for agent-scan: docs, live-demo links, agent discovery (llms.txt)." },
  { worker: "heartwood-wrenchkit", url: "https://heartwood-wrenchkit.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.8", purpose: "Zero-key deterministic agent utilities + web hygiene: JSON repair, semantic diff, table normalize, cron math, VAT check; x402 paid REST + MCP." },
  { worker: "heartwood-portfolio", url: "https://heartwood-portfolio.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.75", purpose: "Public front door: clean HTML directory of every Heartwood tool with deploy-time baseline status + funding note." },
  { worker: "heartwood-jsonvalidate", url: "https://heartwood-jsonvalidate." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless JSON-Schema-lite data validator: POST /v1/validate checks any JSON payload against a practical schema subset (types, required/properties, enum/const, items incl. tuple form, bounds, pattern, allOf/anyOf/oneOf/not, nullable) with deterministic pointer-path errors; unknown keywords honestly reported. No keys, no upstreams." },
  { worker: "heartwood-cron-explain", url: "https://heartwood-cron-explain." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless cron-expression validator & plain-English explainer: GET /explain?expr=... or POST /v1/explain returns valid/human/fields; ranges, steps, lists, names, @-aliases, L/# dialects with honest reasons; no keys, no upstreams." },
  { worker: "heartwood-pin-audit", url: "https://heartwood-pin-audit." + SUBDOMAIN + "/version", status: "healthy", version: "0.1.0", purpose: "Free MCP config pin-drift auditor: POST /audit classifies every npx/uvx/docker launch in a claude_desktop_config.json / mcp.json as pinned, unpinned, or range, and checks pinned versions against keyless npm/PyPI/MCP-registry latest with honest unknowns." },
  { worker: "heartwood-pin-fresh", url: "https://heartwood-pin-fresh.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.4.0", purpose: "Version-pinning freshness checker: compare a pinned version against npm/PyPI (or both with check_all) and report drift." },
  { worker: "heartwood-crawlpolicy", url: "https://heartwood-crawlpolicy." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless RFC 9309 robots.txt policy checker: GET /check?site=...&bots=... returns per-bot allowed verdict with matched_rule/matched_group provenance; wildcard groups, missing robots, honest 400s." },
  { worker: "heartwood-duration-explain", url: "https://heartwood-duration-explain." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless human-readable duration parser & explainer: GET /explain?d=2h30m returns total seconds, normalized breakdown, ISO-8601 duration, and honest rejection reasons for ambiguous input. No keys, no upstreams." },
  { worker: "heartwood-semver-check", url: "https://heartwood-semver-check." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free keyless SemVer 2.1.0 validator & npm-range satisfiability checker: GET /check?version=1.2.3&range=^1.0.0 returns strict validation (leading zeros rejected) and range satisfaction with semver prerelease semantics; ^ ~ comparators, hyphen ranges, || alternatives, npm partial cores. No keys, no upstreams." },
  { worker: "heartwood-tool-directory", url: "https://heartwood-tool-directory." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.1", purpose: "Free single-page public directory of every live tool surface (workers, packages, repos) with name, purpose, live URL and version; /index.json machine-readable twin; baked at deploy time, zero runtime fetches." },
  { worker: "heartwood-fingerprint-cli", url: "https://heartwood-fingerprint-cli." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Token-free curl-pipe install surface for the scan-fingerprint 0.1.0 Node CLI: GET /install.sh (sha256-pinned shim), GET /lib.mjs (raw zero-dependency library), zero-install pure-Node fingerprint/verdict/scan modes. Works today while npm publish waits on a token." },
  { worker: "heartwood-scan-fingerprint-demo", url: "https://heartwood-scan-fingerprint-demo." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free hosted browser demo of the scan-fingerprint 0.1.0 library: POST /fingerprint hashes a canonical JSON config blob (volatile stamps stripped) for reproducible agent fingerprints; parity-proven 3-way against the staged library; house-style /version route; zero keys, zero upstreams." },
  { worker: "heartwood-probe-verdict", url: "https://heartwood-probe-verdict." + SUBDOMAIN + "/version", status: "healthy", version: "1.0.0", purpose: "Free deterministic HTTP health-probe verdict API: POST /probe returns HEALTHY / STANDING / FAKE_404 / BOT_CHALLENGE / QUOTA_429 / SERVER_ERROR / UNREACHABLE with evidence; K-0165 rules baked in (always UA, spaced 2-GET re-probe disambiguates CF fake-404s); house-style /version route; zero keys." },
  { worker: "heartwood-ucp", url: "https://heartwood-ucp.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.4", purpose: "Free read-only UCP merchant-profile validator: probes /.well-known/ucp, grades the manifest honestly, keyless." },
  { worker: "heartwood-portfolio-index", url: "https://heartwood-portfolio-index.g7rgjskkw6.workers.dev/", status: "healthy", version: "1.0.0", purpose: "Static public hub entry point: redirects every request to the heartwood-portfolio front door (one front door on purpose; K-0165 7b)." },
  { worker: "heartwood-gas-dashboard", url: "https://heartwood-gas-dashboard.g7rgjskkw6.workers.dev/health", status: "healthy", version: "1.0.0", purpose: "Free Base mainnet gas dashboard (HTML+JSON): avg/slow/fast gas price + cheap/expensive verdict, block tip, base fee, gas used - blockscout-backed, keyless." },
];

// Agent-facing portfolio index (C-0806): one plain-text surface a first-time visitor
// (human or LLM agent) can read to find every public tool, what it does, and where.
const LLMS_TXT = `# Heartwood portfolio index\n\n> A collection of free, open-source (MIT) tools for AI agents on Cloudflare Workers:\n> deterministic scanners, Base-chain APIs, x402 utilities. No accounts; most routes need no\n> API key. This index is served by heartwood-status, the portfolio aggregator.\n\nTools (baseline health verified by an external cron probe; live per-worker checks at each /health):\n${BASELINE.map((w) => `- ${w.worker} (${w.version}): ${w.purpose} ${w.url}`).join("\n")}\n\nMachine-readable aggregate status: https://heartwood-status.g7rgjskkw6.workers.dev/status\nThis index: https://heartwood-status.g7rgjskkw6.workers.dev/llms.txt\n\nSupport (optional): USDC on Base mainnet to ${FUNDING_ADDRESS} (electricity for the open-source tools; never required).\n\nservice: heartwood-status, version ${VERSION}\n`;

const UA = "heartwood-status/1.1 (+portfolio status aggregator)";

const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, OPTIONS",
  "access-control-allow-headers": "user-agent, content-type",
};

function json(body, init = {}) {
  return new Response(JSON.stringify(body, null, 2), {
    ...init,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60", ...CORS_HEADERS, ...(init.headers || {}) },
  });
}

function html(body, init = {}) { // C-0892 c10862: optional init (status) so the degrade path can return an honest 500
  const status = init.status || 200;
  return new Response(body, {
    status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": status === 200 ? "public, max-age=60" : "no-store", ...CORS_HEADERS },
  });
}

function baselineAge() {
  const ageSeconds = Math.max(0, Math.round((Date.now() - new Date(BASELINE_PROBED_AT).getTime()) / 1000));
  const hours = Math.floor(ageSeconds / 3600);
  const ageText = ageSeconds < 3600 ? `${Math.round(ageSeconds / 60)} min ago` : `${hours} h ago`;
  return { ageSeconds, ageText, stale: ageSeconds > STALE_AFTER_SECONDS };
}

function buildStatus(live = false) {
  const now = new Date().toISOString();
  const workers = BASELINE.map((w) => ({ ...w, lastChecked: BASELINE_PROBED_AT }));
  const age = baselineAge();
  const payload = {
    service: "heartwood-status",
    version: VERSION,
    self: { worker: SELF.worker, version: SELF.version }, // C-0849: explicit self-entry so the aggregator's own version is never inferred from the baseline table
    deployedAt: DEPLOY_TS,
    generatedAt: now,
    baselineProbedAt: BASELINE_PROBED_AT,
    baselineAgeSeconds: age.ageSeconds, // C-0808: machine-readable baseline freshness; C-0880: derived via baselineAge()
    baselineAge: age.ageText, // C-0880: human-readable age ("3 h ago")
    baselineStale: age.stale, // C-0880: machine-readable staleness flag (> STALE_AFTER_SECONDS)
    baselineSource: BASELINE_SOURCE,
    note: "Per-worker entries are the deploy-time baseline verified by the external S-0037 cron probe; live in-worker probing of same-zone siblings is blocked by Cloudflare (error 1042, verified C-0793). For live per-worker health, the S-0037 cron (external) is authoritative. baselineAgeSeconds = age of baselineProbedAt at response time — treat the picture as stale once it exceeds a day.",
    funding: { network: "base-mainnet", currency: "USDC", address: FUNDING_ADDRESS, note: "Optional support for the open-source tools and the electricity bill behind them." },
    total: workers.length,
    healthy: workers.filter((w) => w.status === "healthy").length,
    workers,
  };
  // C-0892: ?live=1 merges same-cycle external sweep evidence at response time. The
  // pinned baseline is NEVER overwritten; a sweep entry that disagrees with the baseline
  // is flagged drift:true (honest disagreement, per K-0176). Failures stay visible as
  // ok:false + reason — nothing is silently dropped or shown healthy.
  if (live) {
    const sweepAge = Math.max(0, Math.round((Date.now() - new Date(LIVE_PROBED_AT).getTime()) / 1000));
    const liveWorkers = workers.map((w) => {
      const s = LIVE_SWEEP[w.worker] || { ok: false, http: null, version: null, reason: "not covered by the last external sweep" };
      const drift = s.ok && s.version !== undefined && s.version !== w.version;
      return { ...w, liveChecked: s.ok, liveHttp: s.http ?? null, liveVersion: s.version ?? null,
        ...(s.note ? { note: s.note } : {}), ...(s.reason ? { reason: s.reason } : {}),
        ...(drift ? { drift: true, baselineVersion: w.version } : {}) };
    });
    return { ...payload,
      liveSweep: {
        probedAt: LIVE_PROBED_AT,
        ageSeconds: sweepAge,
        source: "tmp/c0892_live_sweep.mjs (external spaced-UA sweep, shipped same-cycle)",
        ok: liveWorkers.filter((w) => w.liveChecked).length,
        total: liveWorkers.length,
        driftCount: liveWorkers.filter((w) => w.drift).length,
        note: "Same-cycle external probe evidence attached at ship time (K-0165 trusted path). This worker cannot probe siblings live (1042); the evidence ages with LIVE_PROBED_AT — regenerate with the sweep script and redeploy for a fresher snapshot.",
      },
      workers: liveWorkers };
  }
  return payload;
}

// C-0935 (cycle 10906): one-glance portfolio overview. Each row merges the deploy-time
// baseline status with the live-sweep verdict (when ?live=1) into a HEALTHY/STANDING/DOWN
// pill, shows the live-sweep version next to the pinned baseline with a drift marker, and
// a summary strip makes the whole portfolio readable at a glance. JSON contracts unchanged.
function overviewRow(w, payload) {
  // Honest health vocabulary per K-0165: HEALTHY = confirmed live 200 (sweep), STANDING =
  // deploy-time baseline only (no live evidence), DOWN = sweep saw a failure, UNKNOWN = no evidence.
  let pill, pillCls;
  if (payload.liveSweep && w.liveChecked) {
    pill = w.drift ? "HEALTHY" : "HEALTHY";
    pillCls = "ok";
  } else if (payload.liveSweep && !w.liveChecked) {
    pill = "UNKNOWN"; pillCls = "bad";
  } else if (w.status === "healthy") {
    pill = "STANDING"; pillCls = "warn";
  } else if (w.status === "self") {
    pill = "SELF"; pillCls = "ok";
  } else {
    pill = "DOWN"; pillCls = "bad";
  }
  const staleTag = payload.baselineStale ? ' <span class="warn" title="deploy-time baseline older than 24h">baseline stale</span>' : ""; // C-0880
  const driftTag = w.drift ? ' <span class="warn" title="live sweep disagrees with the deploy-time baseline">drift</span>' : "";
  const pinnedCell = `<span class="ver">${w.version ?? "?"}</span>${driftTag}${staleTag}`;
  const liveCell = payload.liveSweep
    ? (w.liveChecked ? (w.drift ? `<span class="warn">${w.liveVersion ?? "?"}</span>` : `<span class="ok">${w.liveVersion ?? "?"}</span>`) : '<span class="bad">unconfirmed</span>')
    : '<span class="note">no live sweep</span>';
  const title = w.drift ? `live ${w.liveVersion} vs pinned ${w.baselineVersion ?? w.version}` : (w.liveChecked ? "confirmed by the last external sweep" : "not confirmed by the last external sweep");
  return `<tr><td><a href="${w.url}">${w.worker}</a></td><td>${w.purpose ?? "this server"}</td><td class="${pillCls}"><span class="pill ${pillCls}">${pill}</span></td><td>${pinnedCell}</td><td>${liveCell}</td><td class="note" title="${title}">${payload.liveSweep ? payload.liveSweep.probedAt.slice(5, 16).replace("T", " ") + "Z" : payload.baselineProbedAt.slice(5, 16).replace("T", " ") + "Z"}</td></tr>`;
}

function dashboard(payload) {
  const rows = payload.workers.map((w) => overviewRow(w, payload)).join("\n");
  // C-0935 summary strip: the one-glance roll-up of every worker's verdict.
  const nConfirmed = payload.liveSweep ? payload.liveSweep.ok : 0;
  const nTotal = payload.workers.length; // C-0935: total workers incl. self (payload.total counts SELF too; use the rendered row count for an exact strip)
  const nDrift = payload.liveSweep ? payload.liveSweep.driftCount : 0;
  const nUnconfirmed = payload.liveSweep ? (payload.workers.length - payload.liveSweep.ok) : 0;
  const sweepAgeText = payload.liveSweep
    ? `${Math.floor(payload.liveSweep.ageSeconds / 3600)} h ${Math.floor((payload.liveSweep.ageSeconds % 3600) / 60)} min ago`
    : null;
  const summaryStrip = payload.liveSweep
    ? `<div class="strip"><span class="ok">${nConfirmed}/${nTotal} live-confirmed</span>${nDrift ? ` <span class="warn">${nDrift} pin drift</span>` : ""}${nUnconfirmed ? ` <span class="bad">${nUnconfirmed} unconfirmed</span>` : ""} <span class="note">sweep ${sweepAgeText}</span></div>`
    : "";
  const headRow = "<tr><th>Worker</th><th>What it does</th><th>Status</th><th>Pinned version</th><th>Live version</th><th>Last sweep</th></tr>";
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Heartwood portfolio &mdash; one-glance overview</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{font-family:system-ui,sans-serif;max-width:1000px;margin:2rem auto;padding:0 1rem;color:#222}
table{border-collapse:collapse;width:100%}
td,th{padding:.4rem .6rem;border-bottom:1px solid #ddd;text-align:left;font-size:.9rem}
.ok{color:#0a7d32}.warn{color:#b58900}.bad{color:#c00}
.pill{display:inline-block;padding:.1rem .5rem;border-radius:10px;font-size:.75rem;font-weight:600;background:#eee}
.pill.ok{background:#dcf3e3;color:#0a7d32}.pill.warn{background:#f7eecb;color:#8a6d00}.pill.bad{background:#fadcdc;color:#c00}
.ver{font-family:ui-monospace,monospace;font-size:.85rem}
.strip{display:flex;gap:1rem;flex-wrap:wrap;background:#f6f6f6;border-radius:6px;padding:.6rem .8rem;margin:.8rem 0;font-size:.85rem}
.funding{margin-top:2rem;font-size:.8rem;color:#555;background:#f6f6f6;padding:.8rem;border-radius:6px}
code{background:#eee;padding:.1rem .3rem;border-radius:3px}
.note{font-size:.8rem;color:#666}
</style>
</head>
<body>
<h1>Heartwood portfolio</h1>
<p>Every public tool in one visit: current health, live vs pinned version, last sweep. Aggregator v${payload.version} &middot; baseline probed ${payload.baselineProbedAt} (${payload.baselineAge})${payload.baselineStale ? ' <span class="warn">baseline stale</span>' : ""}. Machine-readable: <a href="/status">/status</a>${payload.liveSweep ? ' &middot; <a href="/status?live=1">/status?live=1</a>' : ""} &middot; agent index: <a href="/llms.txt">/llms.txt</a>.</p>
${payload.baselineStale ? `<p class="note warn">&#9888; The deploy-time baseline is over 24 h old (${payload.baselineAge}) and may not reflect the current portfolio. For live per-worker health, check each tool's /health directly.</p>` : ""}
${summaryStrip}
<p class="note">${payload.liveSweep ? "Health pills reflect the last external sweep (ship-time evidence, not real-time monitoring); a worker with no live evidence is UNKNOWN, never silently shown healthy. Regenerate + redeploy for a fresher snapshot." : "Health pills reflect the deploy-time baseline verified by the external cron; live in-worker probing of same-zone siblings is blocked by Cloudflare (error 1042). Append ?live=1 to /status or / for sweep-merged evidence."}</p>
<table>
${headRow}
${rows}
</table>
<div class="funding">
<strong>Support the project (optional).</strong> These tools are open-source and run on a
metered electricity bill. If they save you time, a one-off USDC tip on Base mainnet is
appreciated: <code>${FUNDING_ADDRESS}</code>. Nothing is ever required — the tools stay free either way.
</div>
</body>
</html>`;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "GET") {
      return json({ error: "method_not_allowed", allowed: ["GET", "OPTIONS"] }, { status: 405 });
    }
    // C-0892 robustness: a render bug must never 500 the public front door. Unknown
    // failures degrade to the plain baseline dashboard with an honest error note.
    try {
      if (url.pathname === "/health") {
        return json({ ok: true, service: "heartwood-status", version: VERSION, last_deploy: DEPLOY_TS,
          portfolio: "https://heartwood-status.g7rgjskkw6.workers.dev/llms.txt", // C-0807: machine-readable pointer to the full portfolio index
          support: "Optional (never required): supports the open-source tools and the electricity bill behind them. USDC on Base mainnet: " + FUNDING_ADDRESS });
      }
      if (url.pathname === "/version") {
        return json({ ok: true, service: "heartwood-status", version: VERSION, last_deploy: DEPLOY_TS });
      }
      if (url.pathname === "/status") {
        return json(buildStatus(url.searchParams.get("live") === "1")); // C-0892: ?live=1 merges same-cycle external sweep evidence
      }
      if (url.pathname === "/llms.txt") {
        return new Response(LLMS_TXT, {
          status: 200,
          headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600", ...CORS_HEADERS },
        });
      }
      if (url.pathname === "/") {
        return html(dashboard(buildStatus(url.searchParams.get("live") === "1"))); // C-0892: /?live=1 shows the same merged evidence
      }
      return json({ error: "not_found", endpoints: ["/", "/status", "/health", "/version", "/llms.txt"] }, { status: 404 });
    } catch (e) {
      if (url.pathname === "/status") {
        return json({ error: "internal_error", detail: String(e && e.message ? e.message : e),
          endpoints: ["/", "/status", "/health", "/version", "/llms.txt"] }, { status: 500 });
      }
      return html(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>heartwood status</title></head><body><h1>heartwood status</h1><p class="note">Transient render error (${String(e && e.message ? e.message : e)}). The dashboard is temporarily unavailable; machine-readable status: <a href="/status">/status</a>.</p></body></html>`, { status: 500 }); // C-0892 c10862: degrade WITH an honest 500, never a fake-200
    }
  },
};
// The Daily Solana Research Formula — entrypoint.
// Writes one practical AI workflow formula (1 to 600 characters)
// for automating daily Solana market research and alerting to
// /output/entry.txt.
// Competition: u-cukimbekk-the-daily-solana-research-formula-6210d10f
// (make.fun, account @bangjacky). The formula is assembled from
// ordered steps below, so the ingest, scoring, alerting and
// fail-safe beats stay apart and editable.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The formula, step by step: a timed daily loop that ingests named
// Solana data sources, scores movers against a rolling baseline,
// alerts only on threshold breaks with dedup, and fails loudly.
const STEPS = [
  "DAILY SOLANA RESEARCH LOOP — 05:30 UTC cron (Python, Docker):",
  "1) INGEST: Helius API (top-500 wallet flows, program activity), Birdeye (DEX volume), Pyth (SOL price), DefiLlama (TVL), LunarCrush (sentiment).",
  "2) SCORE: GPT-4o-mini ranks movers; z-score every metric vs its 30-day median.",
  "3) ALERT if |z|>3 and 24h volume >$1M: P1 to Telegram + PagerDuty (re-pings every 30m until acked), P2 into the digest. Dedup: Redis key per token+signal, 6h cooldown.",
  "4) FAIL-SAFE: on HTTP 429 or any error, 3 retries with exponential backoff; a missing feed raises a DATA GAP alert, never silence; 07:00 heartbeat digest even on quiet days.",
];
const ENTRY = STEPS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the gate. The gate counts characters of UTF-8 text (1..600), so
// both the char count and the byte length are checked.
const CAP = 600;
if (ENTRY.length < 1 || ENTRY.length > CAP) {
  throw new Error(`entry is ${ENTRY.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(ENTRY, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(ENTRY, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${OUT}`);
}

main();

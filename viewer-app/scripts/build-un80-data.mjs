#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "yaml";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, "..", "data");
const outDir = join(__dirname, "..", "public");

mkdirSync(outDir, { recursive: true });

const baseline = JSON.parse(
  readFileSync(join(dataDir, "ict-spend-baseline.json"), "utf8")
);
const tap = yaml.parse(readFileSync(join(dataDir, "tap-use-cases.yaml"), "utf8"));
const tracker = yaml.parse(readFileSync(join(dataDir, "action-tracker.yaml"), "utf8"));
const overlap = yaml.parse(readFileSync(join(dataDir, "overlap-signals.yaml"), "utf8"));
const entities = yaml.parse(readFileSync(join(dataDir, "entities.yaml"), "utf8"));

let socialSignalCount = 0;
let monitorMeta = {};

try {
  const social = yaml.parse(readFileSync(join(dataDir, "social-signals.yaml"), "utf8"));
  socialSignalCount = social.signals?.length ?? 0;
} catch {
  /* optional */
}

try {
  const registry = yaml.parse(
    readFileSync(join(dataDir, "un-agencies-social.yaml"), "utf8")
  );
  monitorMeta = {
    agencies_registered: registry.agencies?.length ?? 0,
    system_feeds: (registry.system_feeds ?? registry.meta?.system_feeds ?? []).length,
  };
} catch {
  /* optional */
}

const dashboardData = {
  generated_at: new Date().toISOString(),
  disclaimer: "DRAFT — public secondary data only; not agreed UN position",
  baseline,
  tap,
  tracker,
  overlap,
  entities,
  overlap_signal_count: overlap.signals?.length ?? 0,
  social_signal_count: socialSignalCount,
  monitor: monitorMeta,
  portfolio_count: tap.portfolio?.length ?? 0,
  upstream: "https://techpolicycomms.github.io/un80-wp15-research/",
};

writeFileSync(join(outDir, "un80-data.json"), JSON.stringify(dashboardData, null, 2));
console.log("Built public/un80-data.json");

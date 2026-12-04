import { mkdirSync, writeFileSync } from "node:fs";

// One-line plan: turn $25 into more money in 7 days by flipping
// dollar-store USB chargers on Facebook Marketplace.
const LINE =
  "Buy 20 USB chargers at $1 each from the dollar store ($20), keep $5 for gas, list them at $5 each on Facebook Marketplace today, sell 12 by Sunday for $60; if none sell in 2 days, cut to $3 each or bundle 2 for $5.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

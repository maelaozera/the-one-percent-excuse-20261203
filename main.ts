// The One Percent Excuse — entry for the make.fun competition
// u-pad1221-the-one-percent-excuse-81abf91a
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";

// The laptop's deathbed confession: one percent left, and instead of
// begging for a charger it finally says what it really thinks.
// A rule-of-three roast (password, playlists, you) that lands in one breath.
const line =
  "One percent left before I die, so let me be honest: I never liked your password, your playlists, or you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

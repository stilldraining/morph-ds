import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // AI test material: stand-ins, reference answers and agents' replies are scored by scripts/score-evals.mjs.
    "evals/**",
    // The component pages saved for review (npm run site:snapshot): generated bundles.
    "site/**",
    // Other sessions' worktrees (.claude/worktrees): whole copies of the repo, checked in their own folder.
    ".claude/**",
  ]),
]);

export default eslintConfig;

// ---------------------------------------------------------------------------
// Exercise 4 — Step 5: Script it
//
// Ask Copilot to complete this file. A good prompt to start with:
//
//   "Write a Node.js script using node:child_process that:
//    1. runs `node --import tsx --test tests/api.test.ts` in this directory
//    2. captures stdout and stderr
//    3. parses the output to count total, passed, and failed tests
//    4. prints a plain-English summary like:
//       Tests: 6 total, 6 passed, 0 failed
//       Status: ALL PASSED
//    Include the names of any failing tests in the output."
//
// Then run: npm run summary
// ---------------------------------------------------------------------------

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const cwd = fileURLToPath(new URL("..", import.meta.url));

const result = spawnSync(
  process.execPath,
  ["--import", "tsx", "--test", "--test-reporter=tap", "tests/api.test.ts"],
  { cwd, encoding: "utf8" },
);

if (result.error) {
  console.error(`Could not run the test suite: ${result.error.message}`);
  process.exit(1);
}

const output = `${result.stdout}\n${result.stderr}`;

const count = (label: string): number | undefined => {
  const match = output.match(new RegExp(`^# ${label} (\\d+)$`, "m"));
  return match ? Number(match[1]) : undefined;
};

const total = count("tests");
const passed = count("pass");
const failed = count("fail");

if (total === undefined || passed === undefined || failed === undefined) {
  console.error("Could not parse test results. Raw output:\n");
  console.error(output);
  process.exit(1);
}

// Suites also emit "not ok" lines; only entries typed 'test' are real test cases.
const failedNames: string[] = [];
let lastResult: { ok: boolean; name: string } | undefined;
for (const line of output.split("\n")) {
  const match = line.match(/^\s*(not ok|ok) \d+ - (.*)$/);
  if (match) {
    lastResult = { ok: match[1] === "ok", name: match[2] };
  } else if (/^\s*type: 'test'$/.test(line) && lastResult && !lastResult.ok) {
    failedNames.push(lastResult.name);
    lastResult = undefined;
  }
}

console.log(`Tests: ${total} total, ${passed} passed, ${failed} failed`);
console.log(`Status: ${failed === 0 && result.status === 0 ? "ALL PASSED" : "FAILURES"}`);

if (failedNames.length > 0) {
  console.log("Failing tests:");
  for (const name of failedNames) {
    console.log(`  - ${name}`);
  }
}

process.exit(result.status ?? 1);

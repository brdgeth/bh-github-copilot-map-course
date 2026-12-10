# Exercise 2 — Prompting Results

> Fill in every section below. Replace all _(placeholder)_ text with your own
> observations. `npm run check:exercise -- 2` (from the repository root) checks
> the answer fields; this quoted instruction's example placeholder can stay.

## Attempt 1 — Minimal prompt

**The prompt/comment I used:**

_write a function to filter CSV rows by column and value_

**What Copilot produced (summary):**

_the code did the filtering)_

**Problems / gaps:**

_only the happy path was implemented_

---

## Attempt 2 — Added specifics

**The prompt/comment I used:**

_write me code to parse the CSV, trim whitespace, skip empty lines, and filter rows by the given column and value.  Add error  handling for edge cases including headers, blank lines and trimming whitespace_

**What changed compared to Attempt 1:**

_added error scenarios for validating the input_

---

## Attempt 3 — Full signature, types & examples

**The prompt/JSDoc I used:**

_write code to filter csv files, handle edge cases such as empty lines, whitespace trimming, missing headers, and malformed rows. Provide a complete JSDoc block with @param, @returns and @example, plus explicit types, then implement._

**What changed compared to Attempt 2:**

_added extra code and a JSDoc block, better comments as well_

---

## Reflection

**Which attempt produced the best code, and why?**

_the thrirs attempt as it covered everyhting_

**One thing I'll do differently when prompting Copilot from now on:**

_use the plan mode_

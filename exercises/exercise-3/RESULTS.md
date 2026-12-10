# Exercise 3 — Model Bake-off Results

> Fill in every section. Replace all _(placeholder)_ text with your own
> observations. `npm run check:exercise -- 3` (from the repository root) checks
> the answer fields; this quoted instruction's example placeholder can stay.
> You must run and compare the models yourself; the check cannot observe that.

**The task:** generate a Playwright login test + page object for the sample
app, three times, using three different model tiers via the **model picker**.

Valid demo credentials: `standard_user` / `secret_sauce`

---

## Run 1 — Auto

- **Model shown in picker:** _Auto_
- **Time to a working test:** _139ms and 140ms_
- **Correctness / rework needed:** _None required_
- **Notes:** _None_

## Run 2 — Fast / lightweight model

- **Model used:** _Claude Haiku_
- **Time to a working test:** _139ms and 140ms_
- **Correctness / rework needed:** _None requried_
- **Notes:** _None_

## Run 3 — Reasoning model

- **Model used:** _Claude Sonnet_
- **Time to a working test:** _137ms and 139ms_
- **Correctness / rework needed:** _None requried_
- **Notes:** _None_

---

## Verdict

**Which tier would you reach for day-to-day, and why?**

_the cheapest_

**When is it worth stepping up to a reasoning model?**

_no, not for this particualr use case_

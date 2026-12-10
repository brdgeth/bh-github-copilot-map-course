/**
 * Exercise 6 — Customisation starter.
 *
 * This project intentionally has NO custom instructions of its own.
 * You will create `.github/copilot-instructions.md` at the repo root,
 * then add a feature below and observe how the instructions shape
 * Copilot's suggestions.
 */

export interface TestSuite {
  name: string;
  ciCostInPence: number;
}

export function totalCiCost(suites: TestSuite[]): number {
  return suites.reduce((sum, s) => sum + s.ciCostInPence, 0);
}

const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

/**
 * Formats an amount in pence as a GBP currency string.
 *
 * @param pence - Whole number of pence, e.g. `1234` for £12.34. Negative values are allowed.
 * @returns The formatted amount, e.g. `"£12.34"`, `"£1,234.56"` or `"-£0.99"`.
 * @throws {RangeError} If `pence` is not a finite integer.
 */
export function formatCurrency(pence: number): string {
  if (!Number.isInteger(pence)) {
    throw new RangeError(`pence must be an integer, received ${pence}`);
  }
  return gbpFormatter.format(pence / 100);
}


if (import.meta.url === `file://${process.argv[1]}`) {
  const suites: TestSuite[] = [
    { name: "smoke", ciCostInPence: 499 },
    { name: "regression", ciCostInPence: 1299 },
  ];
  console.log("Total CI cost (pence):", totalCiCost(suites));
}

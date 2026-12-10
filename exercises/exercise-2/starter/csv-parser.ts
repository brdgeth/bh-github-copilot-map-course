/**
 * Exercise 2 — Effective Prompting kata.
 *
 * The task is the SAME for all three attempts:
 *   Parse a CSV of test run results and return only the rows where a given
 *   column matches a given value (e.g. status = "failed").
 *
 * Solve it three times with increasing prompt quality, then record your
 * observations in RESULTS.md.
 *
 * A row is represented as a Record<string, string> keyed by the header names.
 */

export type CsvRow = Record<string, string>;

// =====================================================================
// === Attempt 1 — Minimal prompt =====================================
// Write the barest possible comment above the function and let Copilot
// complete it with minimal guidance.
// =====================================================================
export function filterCsvAttempt1(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  // write a function to filter CSV rows by column and value
  // add code to trim whitespace and ignore blank lines
  const lines = csv.split("\n").map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length === 0) {
    return [];
  }
  const headers = lines[0].split(",").map(header => header.trim());
  const result: CsvRow[] = [];
  for (const line of lines.slice(1)) {
    const values = line.split(",").map(value => value.trim());
    const row: CsvRow = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    if (row[column] === value) {
      result.push(row);
    }
  }
  return result;
}

// =====================================================================
// === Attempt 2 — Add specifics ======================================
// Describe inputs, outputs, and edge cases (headers, empty lines,
// whitespace trimming) before implementing.
// =====================================================================
export function filterCsvAttempt2(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  // write me code to parse the CSV, trim whitespace, skip empty lines, and filter rows by the given column and value.  Add error  handling for edge cases including headers, blank lines and trimming whitespace 
  const lines = csv.split("\n").map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length === 0) {
    throw new Error("CSV is empty or contains only blank lines");
  }
  const headers = lines[0].split(",").map(header => header.trim());
  if (!headers.includes(column)) {
    throw new Error(`Column "${column}" not found in CSV headers`);
  }
  const result: CsvRow[] = [];
  for (const line of lines.slice(1)) {
    const values = line.split(",").map(value => value.trim());
    if (values.length !== headers.length) {
      continue; // skip malformed rows
    }
    const row: CsvRow = {};
    headers.forEach((header, index) => {
      row[header] = values[index];
    });
    if (row[column] === value) {
      result.push(row);
    }
  }
  return result;  
}

// =====================================================================
// === Attempt 3 — Full signature, types & examples ===================
// Provide a complete JSDoc block with @param, @returns and @example,
// plus explicit types, then implement.
// =====================================================================
/**
 * Filters rows in simple comma-separated text by an exact column value.
 *
 * The first nonblank line contains headers. Headers and values are trimmed,
 * blank lines and rows with the wrong number of fields are skipped, and empty
 * fields are allowed. Quoted fields and embedded commas or newlines are not
 * supported.
 *
 * @param csv - CSV text with a header row and zero or more data rows.
 * @param column - The exact trimmed header name to match against.
 * @param value - The exact value the trimmed field must equal.
 * @returns Matching rows as objects keyed by trimmed header names.
 * @throws If the input is empty, a header is blank or duplicated, or the column is missing.
 * @example
 *   filterCsvAttempt3("testName,status\nlogin test,passed\ncheckout test,failed", "status", "failed")
 *   // => [{ testName: "checkout test", status: "failed" }]
 */
export function filterCsvAttempt3(
  csv: string,
  column: string,
  value: string,
): CsvRow[] {
  const lines: string[] = csv.split("\n").map(line => line.trim()).filter(line => line.length > 0);
  if (lines.length === 0) {
    throw new Error("CSV is empty or contains only blank lines");
  }
  const headers: string[] = lines[0].split(",").map(header => header.trim());
  if (headers.some(header => header.length === 0)) {
    throw new Error("CSV headers must not be blank");
  }
  if (new Set(headers).size !== headers.length) {
    throw new Error("CSV headers must be unique");
  }
  if (!headers.includes(column)) {
    throw new Error(`Column "${column}" not found in CSV headers`);
  }
  const result: CsvRow[] = [];
  for (const line of lines.slice(1)) {
    const values: string[] = line.split(",").map(field => field.trim());
    if (values.length !== headers.length) {
      continue;
    }
    const row: CsvRow = Object.fromEntries(headers.map((header, index) => [header, values[index]]));
    if (row[column] === value) {
      result.push(row);
    }
  }
  return result;
}

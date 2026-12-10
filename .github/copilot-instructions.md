## Coding Standards

- Use **TypeScript in strict mode**. Never use the `any` type — prefer precise
  types, generics, or `unknown` with narrowing.
- Every **exported function must have a JSDoc** block documenting its parameters,
  return value, and thrown errors.
## - Prefer a **functional style**: pure functions, `const` bindings, and immutable
##   data over classes and in-place mutation.
- Do not use functions as parameters; prefer passing data and returning results instead.

## Testing

- New and changed behaviour should be covered by unit tests using `node:test` and
  `node:assert/strict`.
- Tests should cover the happy path plus at least two edge case.

## Naming & Style

- Use descriptive, intention-revealing names (`filterActiveUsers`, not `f`).
- Keep functions small and single-purpose.
- Handle errors explicitly; do not swallow exceptions silently.
- Use consistent indentation and spacing.
- Prefer `const` over `let` where possible.
- Avoid deeply nested code; extract helper functions if necessary.
- Use meaningful and consistent naming conventions for variables, functions, and types.
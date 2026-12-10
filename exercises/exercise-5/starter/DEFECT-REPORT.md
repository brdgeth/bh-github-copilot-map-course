# Defect report: Accessibility violations on the Kainos Shop product listing page

**Severity:** Critical. Two critical axe-core violations (`image-alt`, `label`) block screen reader users from understanding products and subscribing. Four serious violations (`color-contrast`, `html-has-lang`) also apply.

**Affected file:** `exercises/exercise-5/starter/app/index.html`

## Steps to reproduce

1. From `exercises/exercise-5/starter`, run `npm test`.
2. Or open `app/index.html` in a browser and run axe DevTools or Lighthouse.
3. Observe the violations listed under "Actual behaviour".

## Expected behaviour

The page has no critical or serious axe-core violations under WCAG 2.0/2.1 A and AA. Specifically:
- Images have alternative text.
- Form controls have accessible labels.
- The `<html>` element declares a language.
- Text and background colours meet the 4.5:1 contrast minimum.

## Actual behaviour

| Impact | Rule | WCAG | Element(s) |
|---|---|---|---|
| Critical | `image-alt` | 1.1.1 | `<img src="product-1.jpg">`, `<img src="product-2.jpg">` |
| Critical | `label` | 1.3.1, 4.1.2 | Two unlabelled `<input type="checkbox">` elements |
| Serious | `html-has-lang` | 3.1.1 | `<html>` |
| Serious | `color-contrast` | 1.4.3 | Body text `#aaaaaa` on white; badges `#ff3333` on `#ff0000`; footer `#555` on `#333`; nav links `#0066cc` on `#0066cc` |

Other problems that axe doesn't report:
- `*:focus { outline: none; }` removes the focus indicator (2.4.7).
- The "Add to cart" controls are `<div onclick>` elements, so they can't be reached or activated by keyboard (2.1.1, 4.1.2).
- The nav icon links have no accessible names (2.4.4, 4.1.2).
- There's no skip link (2.4.1) and no `<h1>` (1.3.1).
- The top bar and footer aren't landmarks (1.3.1).
- The `<section>` elements have no accessible names (1.3.1).

## Fix applied

- **`lang`:** `<html lang="en-GB">`.
- **Contrast:** body text `#595959`, badges `#b00020` with white text, footer `#ffffff` on `#333`, nav links white on `#0066cc`.
- **Focus:** removed `outline: none`. Added `:focus-visible` outlines, with a white outline inside the nav.
- **Images:** `alt="Wireless Headphones"` and `alt="USB-C Hub"`.
- **Form:** `<label for="email">` on the email input, `<fieldset>`/`<legend>` around the checkboxes with each checkbox wrapped in its label, and `aria-label="Subscribe"` on the submit button.
- **Buttons:** "Add to cart" `<div>`s replaced with `<button type="button" class="add-to-cart">`.
- **Nav and footer:** `aria-label` on the nav icon links and the privacy link. The top bar is a `<header>`, and the footer wrapper `<div>` is removed.
- **Structure:** skip link to `#main-content`, `<h1>Product listing</h1>`, and `aria-labelledby` on both sections.

**Verification:** `npm test` passes all 3 tests with 0 critical or serious violations. The keyboard test in `tests/accessibility.test.ts` still only logs its count, because its strict assertion is commented out.

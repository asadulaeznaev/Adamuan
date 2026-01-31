## 2025-05-15 - [Accessible Inline Button Patterns]
**Learning:** In narrative-driven web experiences, interactive elements often appear inline within text (e.g., a "link" to restore a fragment). Using a `<span>` with `role="button"` and `tabindex="0"` is a valid way to maintain the textual flow while ensuring keyboard and screen reader accessibility, provided it includes proper focus styles and `keydown` support.
**Action:** Always check for `<span>` or `<a>` elements used for on-page actions and ensure they have full ARIA role, tabindex, and keyboard event support.

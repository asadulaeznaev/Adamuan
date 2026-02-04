## 2025-02-04 - Semantic Interactive Elements
**Learning:** For accessibility, interactive elements must be implemented with semantically correct HTML tags (e.g., `<button>`, `<a>`). Using non-interactive tags like `<span>` with click handlers is an anti-pattern that breaks keyboard navigation and screen reader expectations.
**Action:** Always replace interactive `<span>` elements with `<button>` (for actions) or `<a>` (for navigation) and apply a CSS reset to maintain the design.

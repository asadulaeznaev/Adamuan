## 2025-05-23 - Interactive Text Elements as Buttons
**Learning:** For accessibility, interactive elements must be implemented with semantically correct HTML tags like `<button>`. Using non-interactive tags like `<span>` with click handlers is an anti-pattern that prevents keyboard navigation and screen reader recognition.
**Action:** Always convert interactive `<span>` or `<div>` elements to `<button>` tags and apply a CSS reset to maintain the design aesthetic.

# Palette's Journal - Critical UX/Accessibility Learnings

## 2024-05-23 - [Interactive Element Accessibility]
**Learning:** Using non-semantic elements like `<span>` with click handlers for interactive features prevents keyboard navigation and screen reader access. In a terminal-style or narrative UI, these can be safely converted to `<button>` elements with a CSS reset to maintain the aesthetic while providing native accessibility.
**Action:** Always check for `<span>` or `<div>` elements with click listeners that perform primary page actions and convert them to `<button>` tags with `focus-visible` styles.

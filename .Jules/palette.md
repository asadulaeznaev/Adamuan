## 2024-07-25 - Interactive Elements Must Use Semantic HTML

**Learning:** An interactive element, such as a clickable link or button, was implemented using a `<span>` tag. This is a critical accessibility anti-pattern because non-semantic tags are not keyboard-focusable and are not recognized as interactive controls by assistive technologies like screen readers. This effectively locks out a segment of users from core content.

**Action:** Always replace non-semantic tags used for interaction (`<span>`, `<div>`) with their correct HTML counterparts (`<a>`, `<button>`). Ensure that `<a>` tags used for on-page actions have `role="button"` for correct semantics and that their click handlers use `event.preventDefault()` to prevent unintended page jumps. Also, provide a clear `:focus-visible` style to give keyboard users a necessary visual cue without altering the experience for mouse users.

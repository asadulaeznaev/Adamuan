## 2024-07-22 - Focus indicators are non-negotiable
**Learning:** Removing the default browser `outline: none` on focus is a critical accessibility failure, even if the color changes. A visible focus indicator, such as a distinct outline, must always be present to assist keyboard navigators. Color-only changes are insufficient for many users.
**Action:** Always provide a clear, high-contrast focus outline for all interactive elements. If removing the default, replace it with a style that is even more apparent and fits the design system. Never rely on color alone.

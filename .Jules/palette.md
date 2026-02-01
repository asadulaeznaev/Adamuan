## 2026-02-01 - Use caution with { once: true } on keyboard listeners

**Learning:** Using `{ once: true }` on a `keydown` event listener for accessibility (e.g., adding Enter/Space support to a non-interactive element) is risky. The listener will be consumed and removed upon *any* key press while the element is focused, including non-triggering keys like `Tab`, `Shift`, or arrow keys. This prevents subsequent attempts to trigger the action with the intended keys.

**Action:** Avoid `{ once: true }` for keyboard listeners. Instead, rely on the element being removed from the DOM during the action's execution, or manually remove the listener only when a triggering key is pressed.

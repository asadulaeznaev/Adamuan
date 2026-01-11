## 2024-07-25 - Stabilizing Playwright Tests with CSS Injection

**Learning:** The project's continuous CSS animations (e.g., `page-breath`) cause element stability timeouts in Playwright, making standard `locator.click()` and even `locator.click(force=True)` unreliable. The most effective solution is to programmatically disable the animations before performing actions.

**Action:** In future Playwright verification scripts for this repository, inject a style tag to disable the specific animations causing instability before interacting with elements (e.g., `page.add_style_tag(content='main { animation: none !important; }')`).
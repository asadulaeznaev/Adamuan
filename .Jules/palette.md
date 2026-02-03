## 2025-05-14 - Semantic buttons for immersive horror experiences
**Learning:** In highly stylized or narrative-driven web experiences, interactive elements often use non-semantic tags (like <span>) to bypass default browser styling. However, this breaks keyboard accessibility. Converting these to <button> tags with a CSS reset (appearance: none, font: inherit) preserves the aesthetic while providing native accessibility.
**Action:** Use <button> for all interactive narrative triggers and apply thematic focus indicators (e.g., Ruby Red #5a0f0f) using :focus-visible.

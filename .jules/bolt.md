## 2024-05-22 - Bun Test Module Resolution
**Learning:** `bun test` fails to resolve path aliases like `@shared/` without explicit configuration (tsconfig/bunfig), which is missing in this environment. However, it resolves relative imports correctly without additional setup.
**Action:** Use relative imports (e.g., `../schema` instead of `@shared/schema`) within `shared/` modules to enable zero-config testing and verification.

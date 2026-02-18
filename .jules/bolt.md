## 2025-02-14 - Drizzle ORM Imports in Restricted Environment
**Learning:** `bun` ignores missing imports if they are unused, but fails at runtime if the module is missing.
**Action:** Always verify imports by attempting to *use* the imported value in a minimal script, not just import it. Be aware that `bun` in this environment may lack installed dependencies in `node_modules` despite them being listed in `package.json`.

## 2025-02-14 - Schema Verification with Empty `node_modules`
**Learning:** `bun build --external ...` is a reliable way to verify TypeScript syntax and import resolution against *expected* externals even when `node_modules` is empty.
**Action:** Use `bun build` for syntax verification when runtime verification is impossible due to missing dependencies.

## 2026-04-01 - Optimizing Drizzle Counters and Filtering
**Learning:** Found an anti-pattern in `shared/server/storage.ts` where database records were fetched into memory and then filtered using JS `.filter()`, and counters were updated using a 2-step `SELECT` then `UPDATE` process which causes race conditions and doubles latency.
**Action:** Use Drizzle's `$dynamic()` to append `.where()` clauses for database-level filtering, and use `sql\`COALESCE(column, 0) + 1\`` for atomic counter increments in a single `UPDATE` query.

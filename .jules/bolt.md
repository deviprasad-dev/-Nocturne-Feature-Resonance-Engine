# Bolt's Journal

## 2026-02-21 - Implicit Performance Expectations
**Learning:** The application sorts almost all content feeds by `timestamp` (DESC), but the database schema lacked indexes on this column. This creates a hidden performance debt that grows linearly with data size (O(N) sort) instead of logarithmic (O(log N)). Drizzle ORM requires explicit index definition in the 3rd argument of `pgTable`, which is easy to miss if relying on default `primaryKey()` behavior.
**Action:** Always check `schema.ts` for indexes on columns used in `orderBy()` clauses in `storage.ts`.

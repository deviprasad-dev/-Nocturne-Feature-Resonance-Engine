## 2024-05-22 - Missing Database Indexes
**Learning:** The Drizzle ORM schema definitions in `shared/schema.ts` lacked indexes on `timestamp` columns, causing inefficient O(N log N) sorting for all list queries (`getDiaries`, `getWhispers`, etc.).
**Action:** Always check `shared/schema.ts` for missing indexes on columns used in `orderBy` or `where` clauses, and add them using the `pgTable` third argument callback.

## 2024-05-23 - [Missing Database Indexes on Timestamp]
**Learning:** Queries frequently sort by `timestamp` (e.g., social feeds), but tables often lack indexes on this column, leading to O(N log N) performance instead of O(log N). In Drizzle ORM, indexes must be defined in the third argument of `pgTable`.
**Action:** Always check `shared/schema.ts` for missing indexes on columns used in `orderBy()` clauses in `storage.ts`.

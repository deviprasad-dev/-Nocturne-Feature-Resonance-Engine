## 2025-02-23 - [Prioritize Database-Level Filtering Over In-Memory Filtering]
**Learning:** Found a pattern where fetching all rows from the database (e.g., `db.select().from(diaries)`) followed by an in-memory `.filter()` in JavaScript was being used. This causes poor scaling and excessive memory usage.
**Action:** Always prefer applying filtering logic directly at the database level using Drizzle ORM `.where()` clauses and the `.$dynamic()` method for conditional queries. When testing against boolean columns with defaults, also check `isNull()` for backward compatibility.

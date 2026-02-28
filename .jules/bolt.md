## 2024-05-24 - Database-Level Filtering with Drizzle ORM
**Learning:** In Drizzle ORM, using in-memory `.filter()` after fetching all rows with `db.select().from(...)` causes inefficient full table scans and memory bloat, especially as the table grows. This is a critical performance anti-pattern.
**Action:** Always prioritize database-level filtering via `.where(eq(...))` over in-memory JavaScript filtering to ensure performance and scalability.

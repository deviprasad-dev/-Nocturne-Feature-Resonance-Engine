## 2024-05-24 - [Push Filtering to the Database]
**Learning:** In Drizzle ORM queries, utilizing `.$dynamic()` to conditionally build `WHERE` clauses (e.g., `query = query.where(...)`) is critical for performance. Filtering data in-memory (e.g., `.filter()`) after fetching all records loads unnecessary rows from PostgreSQL to Node.js, leading to excess memory overhead and poor scalability.
**Action:** Always inspect `.select()` queries to verify if `.filter()` or similar operations can be replaced with database-level `.where()` clauses using `.$dynamic()`.

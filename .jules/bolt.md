## 2024-05-18 - [Database Filtering over In-Memory Filtering]
**Learning:** The `getDiaries` function fetched all diaries into memory and used `.filter()` to remove private ones. This is a severe performance bottleneck (high memory usage and network transfer from DB) as the table grows.
**Action:** Always prioritize database-level filtering via `.where()` over in-memory JavaScript filtering (e.g., `.filter()`) to ensure performance and scalability. Use Drizzle ORM's `$dynamic()` method for conditional where clauses.

## 2025-03-02 - Add Database Indexes for Timestamps
**Learning:** In Drizzle ORM, when database records are frequently queried and ordered by a `timestamp` column (e.g., `diaries`, `whispers`, `mind_maze`, `night_circles`, and `midnight_cafe`), adding a database index to the timestamp column prevents inefficient full table scans, allowing for faster and scalable lookups, especially as data grows over time.
**Action:** Always add `index` definitions inside the third argument callback of the `pgTable` function for columns commonly used in `ORDER BY` or `WHERE` clauses (such as `timestamp`).

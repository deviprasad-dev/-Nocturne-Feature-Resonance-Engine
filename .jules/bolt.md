## 2024-05-20 - [Optimize Counter Increments]
**Learning:** Using `SELECT` followed by `UPDATE` for simple counter increments in Drizzle ORM requires two database round-trips and introduces potential race conditions in concurrent environments.
**Action:** Always use a single atomic `UPDATE` query utilizing Drizzle's `sql` template literal with `COALESCE` (e.g., `sql\`COALESCE(${table.column}, 0) + 1\``) to handle nullable counter fields, prevent race conditions, and minimize database overhead.

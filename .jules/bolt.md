## 2024-03-24 - [Atomic Updates for Database Counters]
**Learning:** Using a `SELECT` followed by an `UPDATE` in Javascript/Typescript code for incrementing database counters (like hearts, responses, replies) introduces race conditions and requires two database round-trips.
**Action:** Always use a single atomic `UPDATE` query utilizing Drizzle ORM's `sql` template literal with `COALESCE` (e.g., `sql\`COALESCE(${table.column}, 0) + 1\``) for nullable counter fields to ensure atomicity and minimize database latency.

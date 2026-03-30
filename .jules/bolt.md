## 2025-03-30 - Atomic Database Updates for Counters
**Learning:** For counter increments or simple field updates in `DatabaseStorage`, always use a single atomic `UPDATE` query (utilizing Drizzle's `sql` template literal and `COALESCE` for nullable fields) instead of a `SELECT` followed by an `UPDATE`. This prevents race conditions under concurrent requests and halves database round-trips.
**Action:** When updating database records based on their current values, always default to atomic SQL updates rather than reading the value into memory first.

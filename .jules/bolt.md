## 2026-02-19 - In-Memory Filtering Anti-Pattern
**Learning:** The application uses `storage.getDiaries(true)` which fetches all records from the database and filters them in memory. This scales linearly with dataset size (O(N)) and consumes excessive memory.
**Action:** Always verify data access patterns in `storage.ts` and prefer database-level filtering (e.g., `.where(...)`) over application-level filtering.

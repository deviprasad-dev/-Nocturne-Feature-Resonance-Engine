## 2025-02-14 - In-Memory Filtering Anti-Pattern
**Learning:** The `getDiaries` function was fetching the entire table and filtering by `isPrivate` in application memory. This scales linearly (O(N)) with total records rather than the result set size, consuming unnecessary DB bandwidth and memory.
**Action:** Replaced with SQL `WHERE` clause to filter at the source. Always audit `filter()` usage on database result sets.

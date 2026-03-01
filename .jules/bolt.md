## 2024-05-24 - Database Level Filtering
**Learning:** Fetching all rows to filter in-memory causes N+1 like performance degradation. The whole result set is sent over the network.
**Action:** Always prioritize database-level filtering via `.where()` over in-memory JavaScript filtering (e.g., `.filter()`) to ensure performance and scalability.

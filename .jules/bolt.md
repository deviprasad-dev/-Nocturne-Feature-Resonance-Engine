## 2026-02-24 - Database Indexing on Time-Series Data
**Learning:** Found that multiple tables were sorting by 'timestamp' without an index. This forces full table scans (O(n)) instead of index scans (O(log n)), which is a critical scalability bottleneck for time-based feeds.
**Action:** Always check schema definitions for columns used in 'ORDER BY' or 'WHERE' clauses and add indexes during schema creation.

## 2024-05-23 - [In-Memory Filtering Bottleneck in Drizzle Queries]
**Learning:** Found an instance in `getDiaries` where data was being filtered in memory (`result.filter(diary => !diary.isPrivate)`) rather than at the database level. For large datasets, fetching unnecessary rows and filtering in JS can cause serious memory bloat and slow network transfers.
**Action:** Always utilize Drizzle's `.where()` or conditionally chain `.$dynamic()` to push filtering down to the PostgreSQL database, which is heavily optimized for these operations.

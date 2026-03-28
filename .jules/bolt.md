
## 2024-03-22 - [Optimizing public diary filtering]
**Learning:** In-memory filtering of private rows (like `diaries.isPrivate`) via JavaScript `.filter()` on the backend loads unnecessary data from the database, wasting server memory and DB bandwidth.
**Action:** Replace in-memory array `.filter()` with Drizzle ORM `.where()` clauses on the query itself. For boolean/nullable columns like `isPrivate`, construct a `$dynamic()` query appending `or(eq(column, false), isNull(column))` to ensure full coverage of truthy/falsy DB state without pulling data into Node memory.

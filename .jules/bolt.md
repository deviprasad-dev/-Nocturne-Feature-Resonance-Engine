
## 2024-03-22 - [Optimizing Boolean Default Columns in Drizzle]
**Learning:** [When translating JavaScript falsy checks like `.filter(obj => !obj.isPrivate)` to Drizzle ORM `.where()` clauses for boolean columns that have default values, checking `eq(column, false)` is not enough. You must use `or(eq(column, false), isNull(column))` to ensure rows where the column evaluates to null are also safely included.]
**Action:** [Always apply `or(eq(column, false), isNull(column))` when querying boolean columns with falsy conditions, to avoid unintended filtering of rows with null values.]

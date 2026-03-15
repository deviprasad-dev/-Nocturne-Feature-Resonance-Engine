## 2024-05-24 - [Push Filtering to Database]
**Learning:** In environments handling potentially large datasets, prioritizing database-level filtering (e.g., using `.$dynamic().where(...)`) over in-memory JavaScript filtering (like `.filter()`) significantly reduces the amount of data transferred over the network from the database and processed by the server, preventing memory exhaustion and slowing down requests.
**Action:** When working with Drizzle ORM, consistently implement conditions inside `.where()` clauses rather than fetching all records and filtering them out manually in JavaScript.

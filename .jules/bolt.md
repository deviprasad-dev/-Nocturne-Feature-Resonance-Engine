## 2024-05-18 - Single Array Passes via Reduce
**Learning:** Combining two array iterations (like summing numeric values and mapping values into a Set) into a single `.reduce()` pass is significantly faster locally than chained array operations, especially within `useMemo` blocks handling query data in React components.
**Action:** When extracting multiple derived properties from the same `useQuery` array data, combine the iterations into a single `.reduce()` step to minimize overhead.

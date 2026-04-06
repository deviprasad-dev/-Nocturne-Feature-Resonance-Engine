## 2024-03-24 - Initializing journal

## 2024-03-24 - [Memoizing Multi-Metric Derived State]
**Learning:** In React functional components with controlled inputs, extracting multiple derived metrics (like total counts and unique sets) using multiple inline O(n) array methods (`reduce`, `map`) inside the render phase causes significant unnecessary calculation overhead on every keystroke.
**Action:** When calculating multiple derived metrics from the same array, consolidate them into a single iteration block (like `for...of` or `reduce`) and wrap the calculation in `useMemo` with the correct dependency array to ensure the heavy lifting only happens when the source data changes, not on every local state update.

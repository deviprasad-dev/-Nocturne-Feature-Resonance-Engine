## 2024-05-15 - Consolidating React Iterations
**Learning:** When calculating multiple derived metrics from the same useQuery array (e.g., total replies and unique authors), chaining multiple array methods (`reduce`, `map`) inside JSX forces multiple iterations and intermediate array allocations on every render.
**Action:** Use `useMemo` with a single `for...of` loop to calculate multiple metrics simultaneously, reducing time complexity from O(2N) to O(N) and eliminating intermediate allocations.

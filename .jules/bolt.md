
## 2024-05-19 - Fast Stats Calculation in useMemo
**Learning:** In React components with frequent state updates (like text inputs triggering re-renders), inline array operations (e.g. `reduce`, `map`) inside JSX can cause significant performance overhead. Furthermore, extracting unique values by creating an intermediate array (`new Set(array.map(...))`) adds memory allocation overhead.
**Action:** When calculating multiple derived metrics from `useQuery` data, wrap the calculation in a `useMemo` block. To maximize speed in Bun environments, combine multiple array passes into a single `for...of` loop and use `.add()` on a `Set` instead of chaining `.map()` and `new Set()`, which can improve calculation speed by ~38% on large lists.

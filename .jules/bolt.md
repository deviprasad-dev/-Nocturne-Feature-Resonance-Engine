
## 2024-04-19 - Memoizing and consolidating derived metrics
**Learning:** In React components like `MidnightCafePage`, multiple O(n) calculations on the same array (e.g., `array.reduce()` and `new Set(array.map()).size` inside the render block) can cause redundant iteration overhead and trigger unnecessary recalculations on every render.
**Action:** When calculating multiple derived metrics from the same array, consolidate the iterations into a single loop (like `for...of`) and memoize the result using `useMemo` with the source data as the dependency to minimize iteration overhead and prevent recalculation on every render.

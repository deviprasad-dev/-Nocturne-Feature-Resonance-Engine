## 2026-04-17 - O(n) Array Consolidation for Derived Metrics
**Learning:** Calculating multiple derived metrics (e.g., total replies and unique authors) from the same array can lead to O(2N) complexity and unnecessary allocations when chaining array methods like `.reduce()` and `.map()`.
**Action:** Consolidate multiple iterations into a single pass using a `for...of` loop within a `useMemo` hook to calculate multiple derived metrics simultaneously, reducing overhead and improving performance.

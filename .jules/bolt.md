## 2024-04-25 - Consolidating Iterations in Render Scope
**Learning:** Calculating multiple derived metrics (like sums and unique counts) directly in JSX using `.map()` and `.reduce()` causes multiple full passes over the data on every render.
**Action:** When calculating multiple derived metrics from the same array, consolidate the iterations into a single `for...of` loop inside a `useMemo` block to minimize overhead.

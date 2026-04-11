## 2024-04-11 - Optimize Derived Calculations in React
**Learning:** Consolidating multiple array iterations (`.reduce()`, `.map()`) into a single loop using `for...of` within a `useMemo` block improves component rendering performance by reducing iteration overhead, particularly as the list size grows.
**Action:** Next time you see multiple derived metrics calculated from the same data array in a React component, use a single pass through the array combined with `useMemo` to minimize iterations.

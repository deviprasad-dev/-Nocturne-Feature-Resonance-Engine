## 2024-05-18 - Single Loop Optimization in React Components
**Learning:** Consolidating multiple array iterations (like `.reduce` and `.map`) into a single `for...of` loop can significantly improve performance, especially when placed inside a `useMemo` hook to prevent redundant calculations on every render.
**Action:** Always check for chained array methods or multiple passes over the same array data, and combine them into a single pass when possible.

## 2025-02-18 - Single Pass Iteration Over Multiple Array Methods
**Learning:** In Bun 1.2.14, calculating multiple derived values (like totals and unique counts) via inline `.reduce()` and `.map()` inside React render cycles is a major O(2N) performance penalty per keystroke when input state changes.
**Action:** Always wrap these derived iterations in `useMemo` and consolidate them into a single `for...of` loop to eliminate both the extra array iterations and intermediate allocations on every render.

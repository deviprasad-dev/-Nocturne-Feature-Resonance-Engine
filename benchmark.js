const { performance } = require('perf_hooks');

// Generate mock data
const midnightCafe = Array.from({ length: 1000 }, (_, i) => ({
  id: i,
  author: `Author ${i % 50}`, // 50 unique authors
  replies: Math.floor(Math.random() * 10),
  content: "Mock post content"
}));

function testCurrent() {
  const start = performance.now();
  for (let i = 0; i < 1000; i++) {
    const totalReplies = midnightCafe.reduce((sum, post) => sum + (post.replies || 0), 0);
    const activeVoices = new Set(midnightCafe.map(post => post.author)).size;
  }
  const end = performance.now();
  return end - start;
}

function testOptimized() {
  const start = performance.now();
  for (let i = 0; i < 1000; i++) {
    let totalReplies = 0;
    const authors = new Set();
    for (const post of midnightCafe) {
      totalReplies += post.replies || 0;
      authors.add(post.author);
    }
    const activeVoices = authors.size;
  }
  const end = performance.now();
  return end - start;
}

console.log("Current (map/reduce/Set):", testCurrent(), "ms");
console.log("Optimized (for...of):", testOptimized(), "ms");

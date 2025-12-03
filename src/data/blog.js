export const blogPosts = [
  {
    id: 1,
    title: "Building a Lock-Free Queue in C++20",
    date: "2025-01-01",
    summary:
      "A deep dive into atomic operations, ring buffers, memory ordering, and lock-free SPSC queue design used in trading engines.",
    content: `
### Overview
Lock-free queues reduce contention and improve throughput in low-latency systems.

### Key Concepts
- std::atomic
- memory_order_relaxed
- cache-line padding
- ABA avoidance

### Why It Matters
Used heavily in:
- Market data pipelines
- Matching engines
- Logging systems
`,
  },
  {
    id: 2,
    title: "Understanding Market Microstructure",
    date: "2025-01-05",
    summary:
      "An introduction to order flow, limit order books, bid-ask spread dynamics, and how HFT strategies interact with microstructure.",
    content: `
### What is Market Microstructure?
It studies how trades happen at the most granular level.

### Topics
- Order books
- Queue position
- Latency arbitrage
- Cancelation strategies
`,
  },
  {
    id: 3,
    title: "Volatility Surface Modelling for Beginners",
    date: "2025-01-10",
    summary:
      "Explaining implied volatility surfaces, arbitrage conditions, interpolation, and GAN-based vol surface generation.",
    content: `
### Why Volatility Surfaces Matter
They encode the market's expectations of future volatility.

### Key Concepts
- Butterfly arbitrage
- Calendar arbitrage
- SABR
- VolGAN frameworks
`,
  },
];

export const projects = [
  {
    id: 1,
    title: "Nanosecond Market Data Replay Engine",
    description:
      "High-performance C++20 replay engine supporting 1M+ events/sec using lock-free SPSC queues, cache-aware design, and timestamp-accurate micro-bursts.",
    tags: ["C++20", "Low-Latency", "Lock-Free", "Linux"],
    link: "https://github.com/chinmay/nano-replay",
  },
  {
    id: 2,
    title: "VolGAN-X: GAN-Based Volatility Surface Generator",
    description:
      "Generative model for arbitrage-free implied volatility surfaces with LASSO-based hedging and microstructure-aware stress modules.",
    tags: ["Python", "GAN", "Quant", "Deep Learning"],
    link: "https://github.com/chinmay/volgan-x",
  },
  {
    id: 3,
    title: "Lock-Free SPSC/MPSC Queue Library",
    description:
      "Custom high-performance lock-free queue library written in C++23 with atomic ring buffers, memory fences, and zero dynamic allocations.",
    tags: ["C++23", "Concurrency", "Atomics", "HPC"],
    link: "https://github.com/chinmay/lockfree-queues",
  },
  {
    id: 4,
    title: "Order Book Simulator",
    description:
      "C++ order book implementation with price-time priority, partial fills, level updates, and synthetic data mode for quant backtesting.",
    tags: ["C++", "Trading Engine", "Order Book"],
    link: "https://github.com/chinmay/orderbook-sim",
  },
];

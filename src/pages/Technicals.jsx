import SectionHeader from "../components/SectionHeader";

export default function Technicals() {
  return (
    <div className="page-container">
      <SectionHeader 
        title="Technical Expertise"
        subtitle="C++ • Low Latency • Quant • Systems" 
      />

      <div className="tech-section">
        <h3>C++ & Systems</h3>
        <ul>
          <li>Templates, STL internals, memory allocators</li>
          <li>Lock-free concurrency, atomics, ring buffers</li>
          <li>Profiling: perf, valgrind, flamegraphs</li>
        </ul>

        <h3>Quant Finance</h3>
        <ul>
          <li>Stochastic calculus</li>
          <li>Derivative pricing</li>
          <li>Volatility surface modeling</li>
          <li>Market microstructure</li>
        </ul>

        <h3>Engineering Tools</h3>
        <ul>
          <li>Git, Docker, CMake, Linux</li>
          <li>Python: NumPy, Pandas, PyTorch</li>
        </ul>
      </div>
    </div>
  );
}

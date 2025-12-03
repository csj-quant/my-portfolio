import SectionHeader from "../components/SectionHeader";

export default function Experience() {
  return (
    <div className="page-container">
      <SectionHeader title="Experience" subtitle="Work • Research • Academics" />

      <div className="experience-section">
        <h2>Wells Fargo — Software Engineer</h2>
        <p>
          Engineered high-throughput backend systems, lock-free concurrency,  
          profiling using perf, Splunk, Grafana, and performance tuning.
        </p>

        <h2>SMU MQF — Graduate Coursework</h2>
        <p>
          Modules in derivatives, stochastic calculus, numerical methods,  
          market microstructure, algorithmic trading.
        </p>
      </div>
    </div>
  );
}

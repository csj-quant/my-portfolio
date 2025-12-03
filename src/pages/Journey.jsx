import { journey } from "../data/journey";
import InteractiveTimeline from "../components/InteractiveTimeline";
import SectionHeader from "../components/SectionHeader";

export default function Journey() {
  return (
    <div className="page-container">
      <SectionHeader 
        title="My Journey"
        subtitle="A timeline that expands when clicked — exactly as designed"
      />

      <InteractiveTimeline items={journey} />

      {/* OPTIONAL: You can add more blocks below */}
      <div style={{ marginTop: "60px" }}>
        <h2>More About My Path</h2>
        <p>
          This section can include long paragraphs, two-column layouts, images,
          cards, videos, or anything you want under the timeline.
        </p>
      </div>
    </div>
  );
}

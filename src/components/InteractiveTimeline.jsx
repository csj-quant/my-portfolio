import { useState } from "react";
import "../styles/journey.css";

export default function InteractiveTimeline({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="journey-wrapper">
      {/* TIMELINE BAR */}
      <div className="timeline-bar">
        {items.map((item, index) => (
          <div
            key={index}
            className={`timeline-dot ${index === activeIndex ? "active-dot" : ""}`}
            onClick={() => setActiveIndex(index)}
          ></div>
        ))}
      </div>

      {/* EXPANDED CONTENT */}
      <div className="timeline-content">
        <h2>{items[activeIndex].title}</h2>
        <p className="period">{items[activeIndex].period}</p>
        <p className="desc">{items[activeIndex].description}</p>

        {/* Optional: images or cards */}
        {items[activeIndex].image && (
          <img className="journey-img" src={items[activeIndex].image} />
        )}
      </div>
    </div>
  );
}

export default function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item, i) => (
        <div key={i} className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>{item.title}</h3>
            <p>{item.period}</p>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function LogEntryCard({ entry }) {
  return (
    <div className="log-card">
      <div className="log-header">
        <div className="log-author">🟡 chinmay</div>
        <div className="log-tag">#{entry.tag}</div>
      </div>

      <p className="log-message">{entry.message}</p>

      <div className="log-time">{entry.time}</div>
    </div>
  );
}

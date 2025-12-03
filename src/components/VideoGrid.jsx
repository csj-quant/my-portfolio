export default function VideoGrid({ videos }) {
  return (
    <div className="video-grid">
      {videos.map((v, i) => (
        <div className="video-card" key={i}>
          <iframe
            src={`https://www.youtube.com/embed/${v}`}
            title="YouTube video"
            allowFullScreen
          ></iframe>
        </div>
      ))}
    </div>
  );
}

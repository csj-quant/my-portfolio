import SectionHeader from "../components/SectionHeader";
import VideoGrid from "../components/VideoGrid";

export default function YouTube() {
  const videos = ["dQw4w9WgXcQ"]; // Replace with your video IDs

  return (
    <div className="page-container">
      <SectionHeader title="YouTube" subtitle="Quant • C++ • Tutorials • Explanations" />

      <VideoGrid videos={videos} />
    </div>
  );
}

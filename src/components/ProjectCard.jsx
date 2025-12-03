export default function ProjectCard({ title, description, tags, link }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="tag-container">
        {tags.map((t, idx) => (
          <span key={idx} className="tag">{t}</span>
        ))}
      </div>

      <a href={link} target="_blank" className="project-btn">
        View Project →
      </a>
    </div>
  );
}

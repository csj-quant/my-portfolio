import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SectionHeader from "../components/SectionHeader";

export default function Projects() {
  return (
    <div className="page-container">
      <SectionHeader title="Projects" subtitle="C++, Quant, and High-Performance Systems" />

      <div className="project-grid">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            title={p.title}
            description={p.description}
            tags={p.tags}
            link={p.link}
          />
        ))}
      </div>
    </div>
  );
}

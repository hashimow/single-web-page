import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  if (projects.length === 0) return <p>No projects found.</p>;
  return (
    <div className="project-grid">
      {projects.map(p => <ProjectCard key={p.id} project={p} />)}
    </div>
  );
}


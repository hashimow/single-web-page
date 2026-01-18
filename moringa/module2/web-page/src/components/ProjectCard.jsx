export default function ProjectCard({ project }) {
  return (
    <div className="project-card">
      {project.image && <img src={project.image} alt={project.title}/>}
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      {project.techStack && project.techStack.map((tech,i)=>(
        <span key={i} className="tech-badge">{tech}</span>
      ))}
      {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>}
    </div>
  );
}

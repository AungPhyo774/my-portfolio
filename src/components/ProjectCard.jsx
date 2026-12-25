
function ProjectCard({ name, description, technology, status, github }) {
  const statusClass =
    status === "Completed"
      ? "completed"
      : status === "In Progress"
      ? "in-progress"
      : "team-project";

  return (
    <div className="project-card">
      <h3>{name}</h3>

      <p>{description}</p>

      <div className="tech-list">
        {technology.map((tech) => (
          <span className="tech-tag" key={tech}>
            {tech}
          </span>
        ))}
      </div>

      <span className={`status-badge ${statusClass}`}>
        {status}
      </span>

      {github && (
        <a href={github} target="_blank" rel="noreferrer">
          View GitHub Profile
        </a>
      )}
    </div>
  );
}

export default ProjectCard;

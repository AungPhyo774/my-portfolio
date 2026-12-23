
function ProjectCard({ name, description, technology, status, github }) {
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

      <p className="project-status">
        Status: {status}
      </p>

      <a href={github} target="_blank" rel="noreferrer">
        View GitHub Profile
      </a>

    </div>
  );
}

export default ProjectCard;

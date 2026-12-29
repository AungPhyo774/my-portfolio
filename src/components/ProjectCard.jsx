
import { ExternalLink, Code } from 'lucide-react';


function ProjectCard({
  name,
  description,
  technology,
  status,
  github,
  image
}) {
  return (
    <article className="project-card">

      <div className="project-image-wrapper">
        <img
          src={image}
          alt={`${name} project screenshot`}
          className="project-image"
          loading="lazy"
        />

        <div className="project-image-overlay">
          <span>PROJECT PREVIEW</span>
        </div>
      </div>

      <div className="project-info">

        <div className="project-title-row">
          <h3>{name}</h3>

          <span
            className={`project-status ${
              status === "Completed"
                ? "completed"
                : "in-progress"
            }`}
          >
            {status}
          </span>
        </div>

        <p className="project-description">
          {description}
        </p>

        <div className="project-tech-list">
          {technology.map((tech) => (
            <span className="project-tech" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        {github && (
          <a
            href={github}
            className="project-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Code size={17} />
            View Source Code
            <ExternalLink size={15} />
          </a>
        )}

      </div>

    </article>
  );
}

export default ProjectCard;
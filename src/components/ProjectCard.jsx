
function ProjectCard(props) {
  return (
    <div className="project-card">
      <h3>{props.name}</h3>

      <p>{props.description}</p>

      <p>Technology: {props.technology}</p>

      <a href={props.github}>
        View on GitHub
      </a>
    </div>
  );
}

export default ProjectCard;

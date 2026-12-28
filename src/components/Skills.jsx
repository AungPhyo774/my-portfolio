
const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    title: "Backend Development",
    skills: ["PHP", "Node.js"]
  },
  {
    title: "Mobile Development",
    skills: ["Flutter", "Dart"]
  },
  {
    title: "Database",
    skills: ["MySQL", "PostgreSQL", "Supabase"]
  },
  {
    title: "Cybersecurity",
    skills: ["Linux", "Networking", "CompTIA Security+"]
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "VS Code"]
  }
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2>My Skills</h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.title}>
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

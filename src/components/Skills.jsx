
import {
  Code2,
  Server,
  Smartphone,
  Database,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "React"]
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["PHP", "Node.js"]
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: ["Flutter", "Dart"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "Supabase"]
  },
  {
    title: "Cybersecurity",
    icon: ShieldCheck,
    skills: ["Linux", "Networking", "CompTIA Security+ (Learning)"]
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code"]
  }
];

function Skills() {
  return (
    <section id="skills" className="skills-section">

      <div className="skills-heading">
       
        <h2>My Skills</h2>
        <p>
          Technologies and tools I use to build
          applications and explore cybersecurity.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <div
              className="skill-card"
              key={group.title}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="skill-icon">
                <Icon size={30} strokeWidth={1.8} />
              </div>

              <h3>{group.title}</h3>

              <div className="skill-list">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}

export default Skills;

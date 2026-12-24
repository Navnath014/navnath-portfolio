
const skills = [
  { name: "HTML5", short: "HTML" },
  { name: "CSS3", short: "CSS" },
  { name: "JavaScript", short: "JS" },
  { name: "React.js", short: "⚛" },
  { name: "Node.js", short: "Node" },
  { name: "Express.js", short: "Ex" },
  { name: "MongoDB", short: "DB" },
  { name: "Git & GitHub", short: "Git" },
];

function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="skills-heading">
        <span className="section-subtitle">MY EXPERTISE</span>

        <h2 className="section-title">
          Technical <span>Skills</span>
        </h2>

        <p>
          Technologies and tools used for web development
          and building modern applications.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon">
              {skill.short}
            </div>

            <h3>{skill.name}</h3>

            <div className="skill-card-line"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

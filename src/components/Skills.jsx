function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "React Router",
    "Git",
    "GitHub",
    "Responsive Design",
  ];

  return (
    <section className="skills-section">
      <h2 className="skills-title">My Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
function Skills() {
  const skills = [
    { name: "HTML", level: "90%" },
    { name: "CSS", level: "85%" },
    { name: "JavaScript", level: "80%" },
    { name: "React", level: "75%" },
    { name: "UI Design", level: "70%" },
    // ❌ removed Git & GitHub
  ];

  return (
    <div className="skills-page">

      <h1 className="skills-title">⚡ My Skills</h1>

      <div className="skills-container">

        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>

            <div className="skill-top">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.level}</span>
            </div>

            <div className="skill-bar">
              <div
                className="skill-fill"
                style={{ width: skill.level }}
              ></div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Skills;
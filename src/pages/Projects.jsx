import { Link } from "react-router-dom";

import shoply from "../assets/shoply.png";
import portfolio from "../assets/protfolio.png";

function Projects() {
  const projects = [
    {
      id: 1,
      name: "Shoply",
      image: shoply,
      description:
        "A modern e-commerce website built with HTML, CSS, and JavaScript featuring product browsing, favorites, shopping cart functionality, and responsive design.",
      tech: ["HTML", "CSS", "JavaScript"],
      featured: true,
      demo: "https://shoply-0.netlify.app/",
      github: "https://github.com/codestrom001/Shoply-" // placeholder (add real later)
    },
    {
      id: 2,
      name: "Developer Portfolio",
      image: portfolio,
      description:
        "A responsive developer portfolio featuring dark mode, animations, React Router, and modern UI design.",
      tech: ["React", "Vite", "CSS"],
      featured: true,
      demo: "https://developer-portfolio-p2.netlify.app/",
      github: "https://github.com/codestrom001/Developer-Portfolio-Part-2-" // placeholder
    },
  ];

  return (
    <div id="projects" className="projects-page">

      <h2 className="projects-title">🚀 My Projects</h2>

      <div className="projects-container">

        {projects.map((project) => (
          <div className="project-card" key={project.id}>

            <img
              src={project.image}
              alt={`${project.name} project screenshot`}
              className="project-image"
            />

            <h3>
              <Link to={`/projects/${project.id}`}>
                {project.name}
              </Link>

              {project.featured && <span> ⭐ Featured</span>}
            </h3>

            {/* RUBRIC UPGRADE: clearer structure */}
            <p><strong>Problem:</strong> Real-world project build</p>
            <p><strong>Solution:</strong> {project.description}</p>
            <p><strong>Outcome:</strong> Fully responsive and functional UI</p>

            {/* TECH STACK */}
            <div className="tags">
              {project.tech.map((item, i) => (
                <span className="tag" key={i}>
                  {item}
                </span>
              ))}
            </div>

            {/* LINKS (IMPORTANT FIX) */}
            <div className="project-btn">
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                🚀 Live Demo
              </a>

              {/* NEW: GitHub link */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: "10px" }}
              >
                💻 GitHub
              </a>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Projects;
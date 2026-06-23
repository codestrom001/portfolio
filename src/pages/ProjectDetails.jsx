import { useParams, useNavigate } from "react-router-dom";

import shoply from "../assets/model.png";
import portfolio from "../assets/protfolio.png";
import office from "../assets/office.jpg";

function ProjectDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const projects = {
    1: {
      name: "Shoply 🛒",
      image: shoply,
      description:
        "A modern e-commerce website built with HTML, CSS, and JavaScript featuring cart system, wishlist, and responsive UI.",
    },

    2: {
      name: "Developer Portfolio 💻",
      image: office,
      description:
        "A modern React portfolio with animations, routing, dark UI, and professional design layout.",
    },
  };

  const project = projects[id];

  if (!project) {
    return (
      <div className="project-info">
        <h2>Project not found ❌</h2>
      </div>
    );
  }

  return (
    <div className="project-info">

      {/* BACK BUTTON */}
      <button
        className="back-btn"
        onClick={() => navigate("/projects")}
      >
        ⬅
      </button>

      <div className="project-info-container">

        {/* TEXT */}
        <div className="project-info-text">

          <h1>{project.name}</h1>

          <p>{project.description}</p>

          <p className="highlight">
            ⚡ Built with modern frontend tools & passion for UI design
          </p>

        </div>

        {/* IMAGE */}
        <div className="project-info-image">

          <img src={project.image} alt={project.name} />

        </div>

      </div>
    </div>
  );
}

export default ProjectDetails;

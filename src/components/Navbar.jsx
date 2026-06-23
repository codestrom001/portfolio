import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 30px",
        background: "#2563eb",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* LOGO */}
      <h2 style={{ color: "white", fontSize: "20px", fontWeight: "bold" }}>
        L.R
      </h2>

      {/* NAV LINKS */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <NavLink to="/" className="nav-item">
          🏠 <span className="nav-label">Home</span>
        </NavLink>

        <NavLink to="/about" className="nav-item">
          👤 <span className="nav-label">About</span>
        </NavLink>

        <NavLink to="/projects" className="nav-item">
          📁 <span className="nav-label">Projects</span>
        </NavLink>

        <NavLink to="/skills" className="nav-item">
          🧠 <span className="nav-label">Skills</span>
        </NavLink>

        <NavLink to="/feedback" className="nav-item">
          ⭐ <span className="nav-label">Feedback</span>
        </NavLink>

        <NavLink to="/contact" className="nav-item">
          📞 <span className="nav-label">Contact</span>
        </NavLink>

        {/* RESUME DOWNLOAD (FIXED REAL WAY) */}
        <a href="/resume.pdf" download className="nav-item">
          📄 <span className="nav-label">Resume</span>
        </a>

        {/* THEME BUTTON */}
        <button
          onClick={toggleTheme}
          style={{
            padding: "6px 10px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            background: "white",
            color: "#2563eb",
            fontWeight: "bold",
          }}
        >
          {theme === "light" ? "🌙" : "☀"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
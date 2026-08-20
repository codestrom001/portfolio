import { Download } from "lucide-react";

function CVSection() {
  return (
    <section id="cv" className="cv-section">
      {/* Animated background */}
      <div className="cv-bg">
        <span className="cv-shape cv-shape-1" />
        <span className="cv-shape cv-shape-2" />
        <span className="cv-shape cv-shape-3" />
        <span className="cv-shape cv-shape-4" />
        <span className="cv-shape cv-shape-5" />

        {/* Orbit rings */}
        <span className="cv-orbit cv-orbit-1" />
        <span className="cv-orbit cv-orbit-2" />
        <span className="cv-orbit cv-orbit-3" />

        {/* Floating particles */}
        <span className="cv-particle cv-particle-1" />
        <span className="cv-particle cv-particle-2" />
        <span className="cv-particle cv-particle-3" />
        <span className="cv-particle cv-particle-4" />
        <span className="cv-particle cv-particle-5" />
        <span className="cv-particle cv-particle-6" />
      </div>

      {/* Center Download Button */}
      <a
        href="/Lima-Rahimzai-CV.pdf"
        download
        className="cv-download-button"
      >
        <span className="cv-download-icon">
          <Download size={18} />
        </span>

        <span>Download CV</span>
      </a>
    </section>
  );
}

export default CVSection;
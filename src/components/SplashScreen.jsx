import { useEffect } from "react";
import {
  Code2,
  Sparkles,
  Terminal,
  Cpu,
  Braces,
  Database,
} from "lucide-react";

export default function SplashScreen({ image, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="splash-screen">
      {/* BACKGROUND */}
      <div className="splash-bg-grid" />

      <div className="splash-glow splash-glow-one" />
      <div className="splash-glow splash-glow-two" />

      {/* FLOATING TECH ICONS */}
      <div className="splash-icon splash-icon-one">
        <Code2 size={22} />
      </div>

      <div className="splash-icon splash-icon-two">
        <Terminal size={20} />
      </div>

      <div className="splash-icon splash-icon-three">
        <Cpu size={21} />
      </div>

      <div className="splash-icon splash-icon-four">
        <Braces size={20} />
      </div>

      <div className="splash-icon splash-icon-five">
        <Database size={19} />
      </div>

      {/* MAIN CHARACTER */}
      <div className="splash-character">
        {/* ROTATING RINGS */}
        <div className="splash-ring splash-ring-one" />
        <div className="splash-ring splash-ring-two" />
        <div className="splash-ring splash-ring-three" />

        {/* ORBITS */}
        <div className="splash-orbit splash-orbit-one" />
        <div className="splash-orbit splash-orbit-two" />

        {/* PROFILE IMAGE */}
        <div className="splash-image-frame">
          <div className="splash-image-inner">
            <img
              src={image}
              alt="Lima"
              className="splash-image"
            />
          </div>
        </div>

        {/* GLOWING DOTS */}
        <span className="splash-dot splash-dot-one" />
        <span className="splash-dot splash-dot-two" />
        <span className="splash-dot splash-dot-three" />
        <span className="splash-dot splash-dot-four" />
      </div>

      {/* TEXT */}
      <div className="splash-content">
        <div className="splash-mini-title">
          <Sparkles size={14} />
          <span>WELCOME TO MY PORTFOLIO</span>
        </div>

        <h1>
          LIMA<span>DEV</span>
        </h1>

        <p>Web & AI Developer</p>

        <div className="splash-loader">
          <div className="splash-loader-bar" />
        </div>

        <small>Initializing experience...</small>
      </div>

      {/* CORNER DECORATIONS */}
      <div className="splash-corner splash-corner-tl" />
      <div className="splash-corner splash-corner-tr" />
      <div className="splash-corner splash-corner-bl" />
      <div className="splash-corner splash-corner-br" />
    </div>
  );
}
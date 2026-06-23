import { useState } from "react";
import pc from "../assets/pc.png";
import bot from "../assets/bot.png";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <div id="about" className="about-container">

      {/* LEFT CONTENT */}
      <div className="about-content">

        <h2 className="about-title">👨‍💻 About Me</h2>

        <p className="about-text">
          I am a passionate frontend developer learning React ⚛️ and building modern web apps 🚀
        </p>

        <p className="about-journey">
          🌟 I just started my journey into <b>AI Engineering 🤖</b>  
          and I’m excited to build the future with code ⚡
        </p>

        {showMore && (
          <div className="about-more">
            <p>🔥 I love coding, UI design, and building real projects.</p>

            <ul>
              <li>💻 Coding</li>
              <li>🎨 UI Design</li>
              <li>🎮 Game Development</li>
              <li>🤖 AI Learning Journey</li>
            </ul>
          </div>
        )}

        <button
          className="about-btn"
          onClick={() => setShowMore(!showMore)}
        >
          {showMore ? "Show Less ❌" : "Show More ✨"}
        </button>

      </div>

      {/* RIGHT IMAGES SIDE BY SIDE */}
      <div className="about-images">

        <img src={pc} alt="PC" className="about-img pc-img" />
        <img src={bot} alt="Bot" className="about-img bot-img" />

      </div>

    </div>
  );
}

export default About;
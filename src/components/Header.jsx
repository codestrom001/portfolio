import { useTheme } from "../context/ThemeContext";

import lightImg from "../assets/p.png";
import darkImg from "../assets/p2.png";

function Header({ name, message }) {
  const { theme } = useTheme();

  const profileImage = theme === "dark" ? darkImg : lightImg;

  return (
    <section className="hero">
      <div className="hero-text">
        <h1>{name}</h1>
        <p>{message}</p>
      </div>

      <div className="hero-image">
        <img src={profileImage} alt="Lima Rahimzai" />
      </div>
    </section>
  );
}

export default Header;
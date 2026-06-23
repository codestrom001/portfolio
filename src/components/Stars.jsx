import { useEffect } from "react";

function Stars() {
  useEffect(() => {
    const colors = ["small", "medium", "large"];

    for (let i = 0; i < 40; i++) {
      const star = document.createElement("div");

      star.classList.add("star");
      star.classList.add(colors[Math.floor(Math.random() * colors.length)]);

      star.style.left = Math.random() * 100 + "vw";
      star.style.top = Math.random() * 100 + "vh";

      star.style.animationDuration = 5 + Math.random() * 10 + "s";

      document.body.appendChild(star);
    }
  }, []);

  return null;
}

export default Stars;
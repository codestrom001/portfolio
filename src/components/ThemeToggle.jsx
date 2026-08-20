import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") !== "light";
  });

  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const toggleTheme = () => {
    setDark((current) => !current);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="
        group
        relative

        flex
        items-center
        justify-center

        w-10
        h-10

        rounded-xl

        bg-[#373F51]
        text-[#D8DBE2]

        border
        border-white/10

        transition-all
        duration-300

        hover:bg-[#58A4B0]
        hover:text-[#1B1B1E]
        hover:scale-105
      "
    >
      {dark ? (
        <Sun
          size={18}
          strokeWidth={1.8}
          className="
            transition-transform
            duration-300
            group-hover:rotate-45
          "
        />
      ) : (
        <Moon
          size={18}
          strokeWidth={1.8}
          className="
            transition-transform
            duration-300
            group-hover:-rotate-12
          "
        />
      )}

      <span
        className="
          pointer-events-none
          absolute
          bottom-full
          left-1/2
          -translate-x-1/2
          mb-3

          whitespace-nowrap

          rounded-lg

          bg-[#373F51]
          px-3
          py-1.5

          text-[11px]
          font-medium
          text-[#D8DBE2]

          border
          border-white/10

          shadow-xl

          opacity-0
          scale-90

          transition-all
          duration-200

          group-hover:opacity-100
          group-hover:scale-100
        "
      >
        {dark ? "Light mode" : "Dark mode"}
      </span>
    </button>
  );
}

export default ThemeToggle;
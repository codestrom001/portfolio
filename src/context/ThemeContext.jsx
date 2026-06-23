import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  // Apply theme to body + save to localStorage
  useEffect(() => {
    localStorage.setItem("theme", theme);

    // remove old class then add new one
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  // FIXED TOGGLE (safe React update)
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
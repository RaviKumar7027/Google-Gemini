import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";




const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  

  return (
    <div className="p-4 flex justify-between items-center shadow">
      <h1 className="text-2xl font-bold">🤖 Gemini Clone Pro</h1>

      <button
        onClick={toggleTheme}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>
    </div>
  );
};

export default Navbar;

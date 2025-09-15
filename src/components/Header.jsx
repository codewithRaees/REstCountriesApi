import { useContext, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Header = () => {
  const [isDark, setIsDark] = useContext(ThemeContext);

  return (
    <header className={`header-container ${isDark ? "dark" : ""}`}>
      <div className="header-content">
        <h2 className="title">
          <a href="/">Where in the world?</a>
        </h2>
        <p
          onClick={() => {
            setIsDark(!isDark);
            localStorage.setItem("isDark", !isDark);
          }}
        >
          <i className={`fa-regular fa-${isDark ? "moon" : "sun"}`}></i>
          &nbsp;&nbsp;{isDark ? "Dark Mode" : "Light Mode"}
          {}
        </p>
      </div>
    </header>
  );
};

export default Header;

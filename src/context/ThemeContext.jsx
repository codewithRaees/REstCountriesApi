import { createContext, useState } from "react";

export const ThemeContext = createContext("Rais");
console.log(ThemeContext);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(localStorage.getItem("isDark"));

  return (
    <ThemeContext.Provider value={[isDark, setIsDark]}>
      {children}
    </ThemeContext.Provider>
  );
}

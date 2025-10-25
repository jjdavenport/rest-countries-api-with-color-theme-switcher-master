import { useEffect, useState } from "react";

const useTheme = () => {
  const prefersDarkMode = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;

  const [darkMode, setDarkMode] = useState(prefersDarkMode);

  useEffect(() => {
    const root = document.documentElement.classList;
    if (darkMode) {
      root.add("scrollbar");
      root.add("scrollbar-thumb-darkBlue");
      root.add("scrollbar-track-veryDarkBlueDarkMode");
    } else {
      root.remove("scrollbar");
      root.remove("scrollbar-thumb-darkBlue");
      root.remove("scrollbar-track-veryDarkBlueDarkMode");
    }
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement.classList;
    if (darkMode) {
      root.add("dark");
    } else {
      root.remove("dark");
    }
  }, [darkMode]);

  return {
    darkMode,
    setDarkMode,
  };
};

export default useTheme;

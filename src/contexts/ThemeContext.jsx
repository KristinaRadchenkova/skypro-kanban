import { useCallback, useEffect, useMemo, useState } from "react";
import { darkTheme, theme as lightTheme } from "../theme/theme";
import { ThemeModeContext } from "./useThemeMode";

const STORAGE_KEY = "skypro-kanban-theme";

const getInitialMode = () => {
  const savedMode = window.localStorage.getItem(STORAGE_KEY);

  if (savedMode === "light" || savedMode === "dark") return savedMode;

  return window.matchMedia?.("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(getInitialMode);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, mode);
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  const toggleTheme = useCallback(() => {
    setMode((currentMode) => (currentMode === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(
    () => ({
      mode,
      isDark: mode === "dark",
      toggleTheme,
      theme: mode === "dark" ? darkTheme : lightTheme,
    }),
    [mode, toggleTheme],
  );

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
    </ThemeModeContext.Provider>
  );
};

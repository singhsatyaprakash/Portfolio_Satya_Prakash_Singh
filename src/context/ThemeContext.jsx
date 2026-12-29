import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

// ================= THEME CONTEXT =================

const ThemeContext = createContext(undefined);

const STORAGE_KEY = "portfolio-theme";

// ================= INITIAL THEME =================

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  try {
    const savedTheme = localStorage.getItem(STORAGE_KEY);

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch {
    // Continue with system preference.
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// ================= THEME PROVIDER =================

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  const isDark = theme === "dark";

  // ================= APPLY THEME =================

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", isDark);
    root.style.colorScheme = theme;

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Theme still works without localStorage.
    }
  }, [theme, isDark]);

  // ================= TOGGLE THEME =================

  const toggleTheme = useCallback(() => {
    setTheme((previousTheme) => (previousTheme === "light" ? "dark" : "light"));
  }, []);

  // ================= CHANGE THEME =================

  const changeTheme = useCallback((newTheme) => {
    if (newTheme === "light" || newTheme === "dark") {
      setTheme(newTheme);
    }
  }, []);

  // ================= SYSTEM THEME =================

  const useSystemTheme = useCallback(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";

    setTheme(systemTheme);
  }, []);

  // ================= CONTEXT VALUE =================

  const contextValue = useMemo(
    () => ({
      theme,
      isDark,
      toggleTheme,
      changeTheme,
      useSystemTheme,
    }),
    [theme, isDark, toggleTheme, changeTheme, useSystemTheme],
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// ================= CUSTOM THEME HOOK =================

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export default ThemeContext;

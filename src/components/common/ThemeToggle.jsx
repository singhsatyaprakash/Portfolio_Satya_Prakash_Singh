import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

// ================= THEME TOGGLE COMPONENT =================

const ThemeToggle = ({ className = "", showLabel = false }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className={`group relative inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-slate-700 transition-colors duration-300 hover:border-indigo-500 hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:bg-indigo-500/10 ${className}`}
    >
      {/* ================= ANIMATED ICON ================= */}

      <div className="relative flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon"
              initial={{
                opacity: 0,
                rotate: -90,
                scale: 0.5,
              }}
              animate={{
                opacity: 1,
                rotate: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                rotate: 90,
                scale: 0.5,
              }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Moon size={22} strokeWidth={1.8} className="text-indigo-400" />
            </motion.span>
          ) : (
            <motion.span
              key="sun"
              initial={{
                opacity: 0,
                rotate: 90,
                scale: 0.5,
              }}
              animate={{
                opacity: 1,
                rotate: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                rotate: -90,
                scale: 0.5,
              }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Sun size={22} strokeWidth={1.8} className="text-amber-500" />
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* ================= OPTIONAL THEME LABEL ================= */}

      {showLabel && (
        <span className="pr-2 text-sm font-medium">
          {isDark ? "Dark Mode" : "Light Mode"}
        </span>
      )}
    </button>
  );
};

export default ThemeToggle;

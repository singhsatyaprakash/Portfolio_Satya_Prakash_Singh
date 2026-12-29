import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  X,
  Download,
  Code2,
  Home,
  UserRound,
  Layers,
  FolderCode,
  Route,
  Trophy,
  BookOpen,
  Mail,
} from "lucide-react";

import ThemeToggle from "./ThemeToggle";

// ================= NAVIGATION LINKS =================

const navLinks = [
  { name: "Home", path: "/", icon: Home },
  { name: "About", path: "/about", icon: UserRound },
  { name: "Skills", path: "/skills", icon: Layers },
  { name: "Projects", path: "/projects", icon: FolderCode },
  { name: "Journey", path: "/journey", icon: Route },
  { name: "Achievements", path: "/achievements", icon: Trophy },
  { name: "Blogs", path: "/blogs", icon: BookOpen },
  { name: "Contact", path: "/contact", icon: Mail },
];

const resumeUrl = "/Satya_Prakash_Singh_Resume.pdf";

// ================= NAVBAR COMPONENT =================

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(
    () => typeof window !== "undefined" && window.scrollY > 20,
  );

  // ================= SCROLL DETECTION =================

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // ================= CLOSE MENU ON DESKTOP =================

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // ================= CLOSE MENU ON ESCAPE =================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // ================= CLOSE MENU ON BROWSER NAVIGATION =================

  useEffect(() => {
    const handleNavigation = () => {
      setIsMenuOpen(false);
    };

    window.addEventListener("popstate", handleNavigation);

    return () => {
      window.removeEventListener("popstate", handleNavigation);
    };
  }, []);

  // ================= LOCK BODY SCROLL =================

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* ================= MAIN NAVIGATION BAR ================= */}

      <nav
        aria-label="Main navigation"
        className={`relative z-50 border-b transition-all duration-300 ${
          isScrolled
            ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95"
            : "border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-950"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-360 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* ================= BRAND LOGO ================= */}

          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            aria-label="Satya Prakash Singh - Home"
            className="group flex shrink-0 items-center gap-3"
          >
            <motion.div
              whileHover={{ rotate: -8, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
            >
              <Code2 size={26} strokeWidth={2} />
            </motion.div>

            <div>
              <h1 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                Satya
                <span className="text-indigo-600 dark:text-indigo-400">.</span>
              </h1>

              <p className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400 sm:block">
                Software Developer
              </p>
            </div>
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <div className="hidden items-center gap-1 xl:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `relative rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    {isActive && (
                      <motion.span
                        layoutId="desktop-active-navigation"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-indigo-600 dark:bg-indigo-400"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* ================= DESKTOP ACTIONS ================= */}

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <ThemeToggle />

            <motion.a
              href={resumeUrl}
              download="Satya_Prakash_Singh_Resume.pdf"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <Download size={17} />
              Resume
            </motion.a>
          </div>

          {/* ================= MOBILE ACTIONS ================= */}

          <div className="flex items-center gap-3 xl:hidden">
            <ThemeToggle />

            <a
              href={resumeUrl}
              download="Satya_Prakash_Singh_Resume.pdf"
              className="hidden items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 sm:inline-flex"
            >
              <Download size={17} />
              Resume
            </a>

            {/* Mobile Menu Button */}

            <button
              type="button"
              onClick={() => setIsMenuOpen((previous) => !previous)}
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 transition-colors hover:border-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <X size={25} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.15 }}
                  >
                    <Menu size={25} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}

      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Mobile Menu Backdrop */}

            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMenuOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 top-20 z-40 bg-black/50 backdrop-blur-sm xl:hidden"
            />

            {/* Mobile Navigation Panel */}

            <motion.div
              key="mobile-menu"
              id="mobile-navigation"
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
              className="fixed bottom-0 right-0 top-20 z-40 flex w-full max-w-sm flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950 xl:hidden"
            >
              {/* ================= MOBILE PROFILE ================= */}

              <div className="border-b border-slate-200 p-6 dark:border-slate-800">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/Satya_Prakash_Singh_Profile.jpg"
                    alt="Satya Prakash Singh"
                    className="h-14 w-14 shrink-0 rounded-full border-2 border-indigo-500 object-cover"
                  />

                  <div>
                    <h2 className="font-bold text-slate-900 dark:text-white">
                      Satya Prakash Singh
                    </h2>

                    <p className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      Software Developer
                    </p>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Cloud & AI Enthusiast
                    </p>
                  </div>
                </div>
              </div>

              {/* ================= MOBILE NAVIGATION LINKS ================= */}

              <div className="flex-1 p-4">
                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Navigation
                </p>

                <div className="space-y-1">
                  {navLinks.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <motion.div
                        key={item.path}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.2,
                          delay: index * 0.035,
                        }}
                      >
                        <NavLink
                          to={item.path}
                          end={item.path === "/"}
                          onClick={() => setIsMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-medium transition-all ${
                              isActive
                                ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                                : "text-slate-600 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <Icon size={20} strokeWidth={1.8} />

                              <span className="flex-1">{item.name}</span>

                              {isActive && (
                                <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                              )}
                            </>
                          )}
                        </NavLink>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* ================= MOBILE MENU FOOTER ================= */}

              <div className="space-y-4 border-t border-slate-200 p-5 dark:border-slate-800">
                {/* Theme Switcher */}

                <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-900">
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Appearance
                    </p>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Customize your theme
                    </p>
                  </div>

                  <ThemeToggle />
                </div>

                {/* Resume Download */}

                <motion.a
                  href={resumeUrl}
                  download="Satya_Prakash_Singh_Resume.pdf"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  <Download size={19} />
                  Download Resume
                </motion.a>

                <p className="text-center text-xs text-slate-400">
                  Designed & Developed by Satya
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

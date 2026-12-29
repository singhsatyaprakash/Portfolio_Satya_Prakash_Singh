import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Home,
  ArrowLeft,
  ArrowRight,
  SearchX,
  FolderCode,
  UserRound,
  Mail,
  Compass,
} from "lucide-react";

// ================= QUICK NAVIGATION =================

const quickLinks = [
  {
    title: "Home",
    description: "Return to the homepage.",
    path: "/",
    icon: Home,
  },
  {
    title: "About Me",
    description: "Learn more about my background.",
    path: "/about",
    icon: UserRound,
  },
  {
    title: "Projects",
    description: "Explore my development projects.",
    path: "/projects",
    icon: FolderCode,
  },
  {
    title: "Contact",
    description: "Get in touch with me.",
    path: "/contact",
    icon: Mail,
  },
];

// ================= NOT FOUND PAGE =================

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* ================= ERROR SECTION ================= */}

      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-16 pt-20 text-center md:pt-28">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          {/* Error Icon */}

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-indigo-100 dark:bg-indigo-500/10"
          >
            <SearchX
              size={48}
              strokeWidth={1.5}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </motion.div>

          {/* Error Code */}

          <h1 className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-8xl font-black tracking-tight text-transparent md:text-[150px]">
            404
          </h1>

          <span className="mt-2 rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            Page Not Found
          </span>

          {/* Error Message */}

          <h2 className="mt-8 text-3xl font-bold md:text-4xl">
            Looks Like You've Lost Your Way
          </h2>

          <p className="mt-5 max-w-xl leading-relaxed text-slate-600 dark:text-slate-400">
            The page you are looking for may have been moved, removed, renamed
            or does not exist. Don't worry, there is still plenty to explore.
          </p>

          {/* Navigation Buttons */}

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-700"
            >
              <Home size={19} />
              Back to Home
            </Link>

            <button
              type="button"
              onClick={() => {
                if (window.history.state?.idx > 0) {
                  navigate(-1);
                } else {
                  navigate("/");
                }
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-6 py-3.5 font-semibold transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:hover:text-indigo-400"
            >
              <ArrowLeft size={19} />
              Go Back
            </button>
          </div>
        </motion.div>
      </section>

      {/* ================= QUICK NAVIGATION ================= */}

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">
            <Compass
              size={28}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>

          <h2 className="text-2xl font-bold md:text-3xl">
            Explore Other Pages
          </h2>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Here are some places you might be looking for.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={item.path}
                  className="group block h-full rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                      <Icon
                        size={25}
                        className="text-indigo-600 dark:text-indigo-400"
                      />
                    </div>

                    <ArrowRight
                      size={20}
                      className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-500"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{item.title}</h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= DEVELOPER MESSAGE ================= */}

      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-lg">
          {/* Terminal Header */}

          <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-900 px-5 py-4">
            <span className="h-3 w-3 rounded-full bg-red-500" />

            <span className="h-3 w-3 rounded-full bg-yellow-500" />

            <span className="h-3 w-3 rounded-full bg-green-500" />

            <span className="ml-3 font-mono text-xs text-slate-400">
              portfolio-terminal
            </span>
          </div>

          {/* Terminal Content */}

          <div className="space-y-3 overflow-x-auto p-6 font-mono text-sm md:p-8">
            <p className="text-emerald-400">$ find requested-page</p>

            <p className="text-red-400">Error: 404 - Page not found.</p>

            <p className="text-slate-400">
              // Even developers take a wrong turn sometimes.
            </p>

            <p className="text-indigo-400">$ cd /home</p>

            <p className="text-emerald-400">
              Ready to explore again.
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
                className="ml-2 inline-block"
              >
                _
              </motion.span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= REPORT BROKEN LINK ================= */}

      <section className="border-t border-slate-200 bg-slate-50 px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900/40">
        <h3 className="text-xl font-bold">Found a Broken Link?</h3>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          If you believe this page should exist, please let me know so I can fix
          it.
        </p>

        <Link
          to="/contact"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400"
        >
          <Mail size={18} />
          Report an Issue
          <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
};

export default NotFound;

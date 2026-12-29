import { useState, useMemo } from "react";
import { motion } from "framer-motion";

import {
  CalendarDays,
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  FolderCode,
  CheckCircle2,
  Clock,
  Layers,
  Filter,
  RotateCcw,
} from "lucide-react";

import TimelineCard from "./TimelineCard";
import projectsData from "../../data/projects.json";

// ================= PROJECT TIMELINE =================

const ProjectTimeline = ({
  projects = projectsData,
  showFilters = true,
  showStatistics = true,
  showOutcomes = true,
  initialSortOrder = "newest",
}) => {
  const [sortOrder, setSortOrder] = useState(initialSortOrder);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // ================= PROJECT CATEGORIES =================

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(projects.map((project) => project.category).filter(Boolean)),
    ];
  }, [projects]);

  // ================= PROJECT STATUSES =================

  const statuses = useMemo(() => {
    return [
      "All",
      ...new Set(projects.map((project) => project.status).filter(Boolean)),
    ];
  }, [projects]);

  // ================= PROJECT STATISTICS =================

  const statistics = useMemo(() => {
    return [
      {
        label: "Total Projects",
        value: projects.length,
        icon: FolderCode,
        color:
          "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
      },
      {
        label: "Completed",
        value: projects.filter((project) => project.status === "Completed")
          .length,
        icon: CheckCircle2,
        color:
          "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
      },
      {
        label: "Ongoing",
        value: projects.filter((project) => project.status === "Ongoing")
          .length,
        icon: Clock,
        color:
          "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
      },
      {
        label: "Technologies Used",
        value: new Set(
          projects.flatMap((project) => project.technologies || []),
        ).size,
        icon: Layers,
        color:
          "bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
      },
    ];
  }, [projects]);

  // ================= FILTER AND SORT PROJECTS =================

  const filteredProjects = useMemo(() => {
    const filtered = projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All" || project.status === selectedStatus;

      return matchesCategory && matchesStatus;
    });

    return filtered.sort((firstProject, secondProject) => {
      const firstDate = Date.parse(firstProject.startDate || "");

      const secondDate = Date.parse(secondProject.startDate || "");

      // Projects without valid dates appear last.

      if (Number.isNaN(firstDate) && Number.isNaN(secondDate)) {
        return 0;
      }

      if (Number.isNaN(firstDate)) return 1;
      if (Number.isNaN(secondDate)) return -1;

      return sortOrder === "newest"
        ? secondDate - firstDate
        : firstDate - secondDate;
    });
  }, [projects, selectedCategory, selectedStatus, sortOrder]);

  // ================= GROUP PROJECTS BY YEAR =================

  const groupedProjects = useMemo(() => {
    const groups = new Map();

    filteredProjects.forEach((project) => {
      const validDate = !Number.isNaN(Date.parse(project.startDate || ""));

      const year = validDate ? project.startDate.slice(0, 4) : "Undated";

      if (!groups.has(year)) {
        groups.set(year, []);
      }

      groups.get(year).push(project);
    });

    return Array.from(groups.entries());
  }, [filteredProjects]);

  // ================= RESET FILTERS =================

  const resetFilters = () => {
    setSelectedCategory("All");
    setSelectedStatus("All");
    setSortOrder(initialSortOrder);
  };

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedStatus !== "All" ||
    sortOrder !== initialSortOrder;

  return (
    <section className="w-full">
      {/* ================= TIMELINE HEADER ================= */}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
          <CalendarDays size={15} />
          Project Timeline
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white md:text-4xl">
          My Development Journey
        </h2>

        <p className="mt-4 max-w-3xl leading-relaxed text-slate-600 dark:text-slate-400">
          A chronological collection of my projects, technical explorations and
          development milestones, reflecting my continuous growth as a software
          developer.
        </p>
      </motion.div>

      {/* ================= PROJECT STATISTICS ================= */}

      {showStatistics && (
        <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={23} />
                </div>

                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </p>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ================= TIMELINE FILTERS ================= */}

      {showFilters && (
        <div className="mb-10 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Filter
                size={18}
                className="text-indigo-600 dark:text-indigo-400"
              />

              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Filter Timeline
              </h3>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400"
              >
                <RotateCcw size={14} />
                Reset Filters
              </button>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Category Filter */}

            <div>
              <label
                htmlFor="timeline-category"
                className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400"
              >
                Project Category
              </label>

              <select
                id="timeline-category"
                value={selectedCategory}
                onChange={(event) => setSelectedCategory(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "All" ? "All Categories" : category}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}

            <div>
              <label
                htmlFor="timeline-status"
                className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400"
              >
                Project Status
              </label>

              <select
                id="timeline-status"
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === "All" ? "All Statuses" : status}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Order */}

            <div>
              <label
                htmlFor="timeline-sort"
                className="mb-2 block text-xs font-semibold text-slate-500 dark:text-slate-400"
              >
                Sort Order
              </label>

              <select
                id="timeline-sort"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                <option value="newest">Newest First</option>

                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* ================= RESULTS INFORMATION ================= */}

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <p
          aria-live="polite"
          className="text-sm text-slate-500 dark:text-slate-400"
        >
          Showing{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            {filteredProjects.length}
          </span>{" "}
          of {projects.length} projects
        </p>

        <button
          type="button"
          onClick={() =>
            setSortOrder((previous) =>
              previous === "newest" ? "oldest" : "newest",
            )
          }
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          {sortOrder === "newest" ? (
            <ArrowDownWideNarrow size={17} />
          ) : (
            <ArrowUpWideNarrow size={17} />
          )}

          {sortOrder === "newest" ? "Newest First" : "Oldest First"}
        </button>
      </div>

      {/* ================= EMPTY STATE ================= */}

      {filteredProjects.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/50"
        >
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-500/10">
            <FolderCode
              size={32}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            No Projects Found
          </h3>

          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {projects.length === 0
              ? "New projects will appear here as they are added."
              : "No projects match the selected filters. Try changing your category or project status."}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <RotateCcw size={16} />
              Reset Filters
            </button>
          )}
        </motion.div>
      ) : (
        /* ================= YEAR-WISE TIMELINE ================= */

        <div className="space-y-10">
          {groupedProjects.map(([year, yearProjects]) => (
            <div key={year}>
              {/* ================= YEAR HEADING ================= */}

              <motion.div
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="mb-8 flex items-center gap-4"
              >
                <div className="flex items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-3 dark:border-indigo-500/20 dark:bg-indigo-500/10">
                  <CalendarDays
                    size={22}
                    className="text-indigo-600 dark:text-indigo-400"
                  />

                  <h3 className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {year}
                  </h3>
                </div>

                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />

                <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {yearProjects.length}{" "}
                  {yearProjects.length === 1 ? "Project" : "Projects"}
                </span>
              </motion.div>

              {/* ================= INDIVIDUAL PROJECTS ================= */}

              <div>
                {yearProjects.map((project, index) => (
                  <TimelineCard
                    key={project.id || project.slug}
                    project={project}
                    index={index}
                    isLast={index === yearProjects.length - 1}
                    showOutcomes={showOutcomes}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= TIMELINE END ================= */}

      {filteredProjects.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-4 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/50 px-6 py-10 text-center dark:border-indigo-500/20 dark:bg-indigo-500/5"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/10">
            <CodeJourneyIcon />
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            The Journey Continues...
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Every project represents a new learning experience. This timeline
            will continue to grow as I explore new technologies, build
            innovative solutions and take on new challenges.
          </p>
        </motion.div>
      )}
    </section>
  );
};

// ================= TIMELINE END ICON =================

const CodeJourneyIcon = () => {
  return (
    <FolderCode
      size={28}
      strokeWidth={1.8}
      className="text-indigo-600 dark:text-indigo-400"
    />
  );
};

export default ProjectTimeline;

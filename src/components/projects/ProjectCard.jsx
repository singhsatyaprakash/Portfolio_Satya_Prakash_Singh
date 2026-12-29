import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FolderCode,
  Github,
  ExternalLink,
  ArrowRight,
  CalendarDays,
  Star,
  Layers,
  BrainCircuit,
  Cloud,
  Code2,
} from "lucide-react";

// ================= CATEGORY CONFIGURATION =================

const categoryConfig = {
  "Full Stack": {
    icon: Layers,
    color:
      "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
  },
  "Artificial Intelligence": {
    icon: BrainCircuit,
    color:
      "bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
  },
  "Machine Learning": {
    icon: BrainCircuit,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
  },
  "Cloud Computing": {
    icon: Cloud,
    color: "bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400",
  },
  "Web Development": {
    icon: Code2,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  },
};

const defaultCategory = {
  icon: FolderCode,
  color: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
};

// ================= STATUS CONFIGURATION =================

const statusConfig = {
  Completed: {
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  Ongoing: {
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    dot: "bg-blue-500",
  },
  Planned: {
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  Archived: {
    color: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
    dot: "bg-slate-500",
  },
};

// ================= PROJECT CARD =================

const ProjectCard = ({
  project,
  index = 0,
  showFeatured = true,
  maxTechnologies = 5,
}) => {
  if (!project) return null;

  const category = categoryConfig[project.category] || defaultCategory;

  const status = statusConfig[project.status] || statusConfig.Planned;

  const CategoryIcon = category.icon;

  const technologies = project.technologies || [];

  const visibleTechnologies = technologies.slice(0, maxTechnologies);

  const remainingTechnologies = Math.max(
    0,
    technologies.length - maxTechnologies,
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.08, 0.4),
      }}
      whileHover={{ y: -5 }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
    >
      {/* ================= PROJECT THUMBNAIL ================= */}

      <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-800">
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.title}`}
          className="block h-full w-full"
        >
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={`${project.title} project preview`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-slate-100 to-violet-100 dark:from-slate-900 dark:via-indigo-950 dark:to-slate-800">
              {/* Decorative Background */}

              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-indigo-500/10" />

              <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-violet-500/10" />

              <div className="relative flex flex-col items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-indigo-200 bg-white/80 shadow-sm dark:border-indigo-500/20 dark:bg-slate-900/80">
                  <CategoryIcon
                    size={40}
                    strokeWidth={1.5}
                    className="text-indigo-600 dark:text-indigo-400"
                  />
                </div>

                <span className="px-4 text-center text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {project.title}
                </span>
              </div>
            </div>
          )}
        </Link>

        {/* ================= FEATURED BADGE ================= */}

        {showFeatured && project.featured && (
          <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
            <Star size={13} fill="currentColor" />
            Featured
          </div>
        )}

        {/* ================= PROJECT STATUS ================= */}

        <div
          className={`absolute right-4 top-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${status.color}`}
        >
          <span
            className={`h-2 w-2 rounded-full ${status.dot} ${
              project.status === "Ongoing" ? "animate-pulse" : ""
            }`}
          />

          {project.status || "Unspecified"}
        </div>
      </div>

      {/* ================= PROJECT CONTENT ================= */}

      <div className="flex flex-1 flex-col p-6">
        {/* Category */}

        <div className="mb-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold ${category.color}`}
          >
            <CategoryIcon size={14} />

            {project.category || "Project"}
          </span>
        </div>

        {/* Project Title */}

        <Link to={`/projects/${project.slug}`}>
          <h3 className="text-xl font-bold leading-snug text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">
            {project.title}
          </h3>
        </Link>

        {/* Project Subtitle */}

        {project.subtitle && (
          <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
            {project.subtitle}
          </p>
        )}

        {/* Project Duration */}

        {project.duration && (
          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <CalendarDays size={15} />

            <span>{project.duration}</span>
          </div>
        )}

        {/* Project Description */}

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.shortDescription || project.description}
        </p>

        {/* ================= TECHNOLOGIES ================= */}

        {technologies.length > 0 && (
          <div className="mb-6 mt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Technologies
            </p>

            <div className="flex flex-wrap gap-2">
              {visibleTechnologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {technology}
                </span>
              ))}

              {remainingTechnologies > 0 && (
                <span
                  title={technologies.slice(maxTechnologies).join(", ")}
                  className="rounded-md bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                >
                  +{remainingTechnologies} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* ================= PROJECT ACTIONS ================= */}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          {/* View Project Details */}

          <Link
            to={`/projects/${project.slug}`}
            className="group/details inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            View Details
            <ArrowRight
              size={17}
              className="transition-transform group-hover/details:translate-x-1"
            />
          </Link>

          {/* External Links */}

          <div className="flex items-center gap-2">
            {/* GitHub Repository */}

            {project.githubUrl && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="View source code"
                aria-label={`View ${project.title} source code`}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <Github size={18} />
              </motion.a>
            )}

            {/* Live Project */}

            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open live project"
                aria-label={`Open ${project.title} live demo`}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-400 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
              >
                <ExternalLink size={18} />
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;

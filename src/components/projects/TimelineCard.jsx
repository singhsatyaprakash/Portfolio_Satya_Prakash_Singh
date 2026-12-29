import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  CalendarDays,
  FolderCode,
  Layers,
  BrainCircuit,
  Cloud,
  Code2,
  Github,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Clock,
  CircleDashed,
  Star,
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
    icon: CheckCircle2,
    color:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  },
  Ongoing: {
    icon: Clock,
    color: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  },
  Planned: {
    icon: CircleDashed,
    color:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  },
  Archived: {
    icon: FolderCode,
    color: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  },
};

// ================= DATE FORMATTER =================

const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(`${date.slice(0, 7)}-01T00:00:00Z`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

// ================= TIMELINE CARD =================

const TimelineCard = ({
  project,
  index = 0,
  isLast = false,
  maxTechnologies = 6,
  showOutcomes = true,
}) => {
  if (!project) return null;

  const category = categoryConfig[project.category] || defaultCategory;

  const status = statusConfig[project.status] || statusConfig.Planned;

  const CategoryIcon = category.icon;
  const StatusIcon = status.icon;

  const technologies = project.technologies || [];
  const outcomes = project.outcomes || [];

  const startDate = formatDate(project.startDate);

  const endDate = project.endDate
    ? formatDate(project.endDate)
    : project.status === "Ongoing"
      ? "Present"
      : "";

  const duration =
    project.duration || [startDate, endDate].filter(Boolean).join(" - ");

  return (
    <div className="relative pb-10 pl-12 md:pl-20">
      {/* ================= TIMELINE CONNECTOR ================= */}

      {!isLast && (
        <div className="absolute bottom-0 left-[19px] top-8 w-0.5 bg-slate-200 dark:bg-slate-800 md:left-[27px]" />
      )}

      {/* ================= TIMELINE MARKER ================= */}

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="absolute left-0 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-indigo-600 text-white shadow-md dark:border-slate-950 md:h-14 md:w-14"
      >
        <CategoryIcon size={22} strokeWidth={1.8} />
      </motion.div>

      {/* ================= PROJECT DATE ================= */}

      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="mb-4 flex flex-wrap items-center gap-3"
      >
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          <CalendarDays size={17} />

          {duration || "Date not specified"}
        </span>

        {project.status === "Ongoing" && (
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            In Progress
          </span>
        )}
      </motion.div>

      {/* ================= PROJECT CARD ================= */}

      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.4,
          delay: Math.min(index * 0.08, 0.3),
        }}
        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="p-5 sm:p-7">
          {/* ================= PROJECT HEADER ================= */}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold ${category.color}`}
            >
              <CategoryIcon size={15} />

              {project.category || "Project"}
            </span>

            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${status.color}`}
            >
              <StatusIcon size={14} />

              {project.status || "Unspecified"}
            </span>
          </div>

          {/* ================= PROJECT TITLE ================= */}

          <div className="mt-5">
            <div className="flex flex-wrap items-center gap-3">
              <Link to={`/projects/${project.slug}`}>
                <h3 className="text-xl font-bold text-slate-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400 md:text-2xl">
                  {project.title}
                </h3>
              </Link>

              {project.featured && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
                  <Star size={12} fill="currentColor" />
                  Featured
                </span>
              )}
            </div>

            {project.subtitle && (
              <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {project.subtitle}
              </p>
            )}
          </div>

          {/* ================= PROJECT DESCRIPTION ================= */}

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 md:text-base">
            {project.shortDescription || project.description}
          </p>

          {/* ================= PROJECT THUMBNAIL ================= */}

          {project.thumbnail && (
            <Link
              to={`/projects/${project.slug}`}
              className="mt-6 block overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
            >
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                loading="lazy"
                decoding="async"
                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-64"
              />
            </Link>
          )}

          {/* ================= PROJECT OUTCOMES ================= */}

          {showOutcomes && outcomes.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-4 text-sm font-bold text-slate-900 dark:text-white">
                Key Outcomes
              </h4>

              <div className="grid gap-3 sm:grid-cols-2">
                {outcomes.slice(0, 4).map((outcome, outcomeIndex) => (
                  <div
                    key={outcomeIndex}
                    className="flex items-start gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800/50"
                  >
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />

                    <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {outcome}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TECHNOLOGIES ================= */}

          {technologies.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Technologies Used
              </h4>

              <div className="flex flex-wrap gap-2">
                {technologies.slice(0, maxTechnologies).map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {technology}
                  </span>
                ))}

                {technologies.length > maxTechnologies && (
                  <span
                    title={technologies.slice(maxTechnologies).join(", ")}
                    className="rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                  >
                    +{technologies.length - maxTechnologies} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* ================= PROJECT ACTIONS ================= */}

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            {/* Project Details */}

            <Link
              to={`/projects/${project.slug}`}
              className="group/details inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              View Details
              <ArrowRight
                size={17}
                className="transition-transform group-hover/details:translate-x-1"
              />
            </Link>

            {/* GitHub Repository */}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <Github size={17} />
                Source Code
              </a>
            )}

            {/* Live Project */}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <ExternalLink size={17} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
};

export default TimelineCard;

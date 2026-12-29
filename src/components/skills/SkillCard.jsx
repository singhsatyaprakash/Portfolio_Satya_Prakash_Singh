import { motion } from "framer-motion";

import {
  Code2,
  Monitor,
  Server,
  Database,
  Cloud,
  Container,
  BrainCircuit,
  Brain,
  ShieldCheck,
  Activity,
  GraduationCap,
  Wrench,
  Layers,
  CheckCircle2,
} from "lucide-react";

// ================= ICON CONFIGURATION =================

const iconMap = {
  Code2,
  Monitor,
  Server,
  Database,
  Cloud,
  Container,
  BrainCircuit,
  Brain,
  ShieldCheck,
  Activity,
  GraduationCap,
  Wrench,
  Layers,
};

// ================= COLOR CONFIGURATION =================

const colorMap = {
  blue: {
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    badge:
      "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/5 dark:text-blue-400 dark:border-blue-500/20",
    border: "hover:border-blue-400 dark:hover:border-blue-500/50",
    accent: "bg-blue-500",
  },

  indigo: {
    icon: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
    badge:
      "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-500/5 dark:text-indigo-400 dark:border-indigo-500/20",
    border: "hover:border-indigo-400 dark:hover:border-indigo-500/50",
    accent: "bg-indigo-500",
  },

  emerald: {
    icon: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    badge:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/5 dark:text-emerald-400 dark:border-emerald-500/20",
    border: "hover:border-emerald-400 dark:hover:border-emerald-500/50",
    accent: "bg-emerald-500",
  },

  orange: {
    icon: "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    badge:
      "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-500/5 dark:text-orange-400 dark:border-orange-500/20",
    border: "hover:border-orange-400 dark:hover:border-orange-500/50",
    accent: "bg-orange-500",
  },

  sky: {
    icon: "bg-sky-100 text-sky-600 dark:bg-sky-500/10 dark:text-sky-400",
    badge:
      "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/5 dark:text-sky-400 dark:border-sky-500/20",
    border: "hover:border-sky-400 dark:hover:border-sky-500/50",
    accent: "bg-sky-500",
  },

  violet: {
    icon: "bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    badge:
      "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/5 dark:text-violet-400 dark:border-violet-500/20",
    border: "hover:border-violet-400 dark:hover:border-violet-500/50",
    accent: "bg-violet-500",
  },

  purple: {
    icon: "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    badge:
      "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/5 dark:text-purple-400 dark:border-purple-500/20",
    border: "hover:border-purple-400 dark:hover:border-purple-500/50",
    accent: "bg-purple-500",
  },

  pink: {
    icon: "bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
    badge:
      "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-500/5 dark:text-pink-400 dark:border-pink-500/20",
    border: "hover:border-pink-400 dark:hover:border-pink-500/50",
    accent: "bg-pink-500",
  },

  red: {
    icon: "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400",
    badge:
      "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/5 dark:text-red-400 dark:border-red-500/20",
    border: "hover:border-red-400 dark:hover:border-red-500/50",
    accent: "bg-red-500",
  },

  cyan: {
    icon: "bg-cyan-100 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400",
    badge:
      "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/5 dark:text-cyan-400 dark:border-cyan-500/20",
    border: "hover:border-cyan-400 dark:hover:border-cyan-500/50",
    accent: "bg-cyan-500",
  },

  amber: {
    icon: "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    badge:
      "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/5 dark:text-amber-400 dark:border-amber-500/20",
    border: "hover:border-amber-400 dark:hover:border-amber-500/50",
    accent: "bg-amber-500",
  },

  slate: {
    icon: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
    badge:
      "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700",
    border: "hover:border-slate-400 dark:hover:border-slate-600",
    accent: "bg-slate-500",
  },
};

// ================= SKILL CARD =================

const SkillCard = ({
  skill,
  index = 0,
  showDescription = true,
  showCount = true,
  maxSkills = Infinity,
  variant = "default",
}) => {
  if (!skill) return null;

  const Icon = iconMap[skill.icon] || Layers;

  const colors = colorMap[skill.color] || colorMap.indigo;

  const technologies = Array.isArray(skill.skills)
    ? [...new Set(skill.skills.filter(Boolean))]
    : [];

  const skillLimit = Math.max(0, maxSkills);

  const visibleSkills = technologies.slice(0, skillLimit);

  const remainingSkills = technologies.length - visibleSkills.length;

  const isCompact = variant === "compact";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.07, 0.35),
      }}
      whileHover={{ y: -4 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 ${colors.border} ${
        isCompact ? "p-5" : "p-6 md:p-7"
      }`}
    >
      {/* ================= TOP ACCENT ================= */}

      <div
        className={`absolute left-0 right-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${colors.accent}`}
      />

      {/* ================= SKILL HEADER ================= */}

      <div className="flex items-start justify-between gap-4">
        <div
          className={`flex shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${colors.icon} ${
            isCompact ? "h-11 w-11" : "h-14 w-14"
          }`}
        >
          <Icon
            size={isCompact ? 23 : 28}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        {showCount && (
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
            {technologies.length}{" "}
            {technologies.length === 1 ? "Skill" : "Skills"}
          </span>
        )}
      </div>

      {/* ================= CATEGORY TITLE ================= */}

      <h3
        className={`mt-5 font-bold leading-snug text-slate-900 dark:text-white ${
          isCompact ? "text-lg" : "text-xl"
        }`}
      >
        {skill.category || "Technical Skills"}
      </h3>

      {/* ================= DESCRIPTION ================= */}

      {showDescription && skill.description && (
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {skill.description}
        </p>
      )}

      {/* ================= DIVIDER ================= */}

      <div className="my-5 h-px w-full bg-slate-200 dark:bg-slate-800" />

      {/* ================= SKILL TECHNOLOGIES ================= */}

      {technologies.length > 0 ? (
        <div className="flex-1">
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Technologies & Concepts
          </p>

          <div className="flex flex-wrap gap-2">
            {visibleSkills.map((technology) => (
              <span
                key={technology}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5 ${colors.badge}`}
              >
                <CheckCircle2 size={13} strokeWidth={2} aria-hidden="true" />

                {technology}
              </span>
            ))}

            {/* Remaining Skills */}

            {remainingSkills > 0 && (
              <span
                title={technologies.slice(skillLimit).join(", ")}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                +{remainingSkills} more
              </span>
            )}
          </div>
        </div>
      ) : (
        <p className="text-sm italic text-slate-500 dark:text-slate-400">
          Skills will be added soon.
        </p>
      )}
    </motion.article>
  );
};

export default SkillCard;

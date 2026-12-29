import { useState, useEffect, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Award,
  Cloud,
  Database,
  Layers,
  ShieldCheck,
  GraduationCap,
  Code2,
  CalendarDays,
  ExternalLink,
  Download,
  Eye,
  X,
  Star,
  FileText,
  Building2,
  BadgeCheck,
} from "lucide-react";

// ================= ICON CONFIGURATION =================

const iconMap = {
  Award,
  Cloud,
  Database,
  Layers,
  ShieldCheck,
  GraduationCap,
  Code2,
};

// ================= COLOR CONFIGURATION =================

const colorMap = {
  orange: {
    icon: "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
    badge:
      "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400",
    gradient:
      "from-orange-50 to-amber-100 dark:from-orange-950/40 dark:to-slate-900",
  },

  emerald: {
    icon: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    badge:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    gradient:
      "from-emerald-50 to-teal-100 dark:from-emerald-950/40 dark:to-slate-900",
  },

  indigo: {
    icon: "bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
    badge:
      "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400",
    gradient:
      "from-indigo-50 to-violet-100 dark:from-indigo-950/40 dark:to-slate-900",
  },

  blue: {
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    badge: "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    gradient: "from-blue-50 to-sky-100 dark:from-blue-950/40 dark:to-slate-900",
  },

  violet: {
    icon: "bg-violet-100 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    badge:
      "bg-violet-50 text-violet-700 dark:bg-violet-500/10 dark:text-violet-400",
    gradient:
      "from-violet-50 to-purple-100 dark:from-violet-950/40 dark:to-slate-900",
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
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
};

// ================= CERTIFICATE PREVIEW =================

const CertificatePreview = ({ certificate, onClose }) => {
  const titleId = useId();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleEscape);

      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
      >
        {/* ================= MODAL HEADER ================= */}

        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 dark:border-slate-800">
          <div>
            <h3
              id={titleId}
              className="text-lg font-bold text-slate-900 dark:text-white"
            >
              {certificate.title}
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {certificate.issuer}
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close certificate preview"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition hover:bg-red-100 hover:text-red-600 dark:bg-slate-800 dark:text-slate-300"
          >
            <X size={20} />
          </button>
        </div>

        {/* ================= CERTIFICATE IMAGE ================= */}

        <div className="min-h-0 flex-1 overflow-auto bg-slate-100 p-4 dark:bg-slate-950 md:p-6">
          {certificate.image ? (
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate`}
              className="mx-auto max-h-[65dvh] w-auto max-w-full rounded-lg object-contain shadow-lg"
            />
          ) : certificate.certificateUrl ? (
            <iframe
              src={certificate.certificateUrl}
              title={`${certificate.title} certificate PDF`}
              className="h-[60dvh] w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800"
            />
          ) : (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4">
              <FileText size={48} className="text-slate-400" />

              <p className="text-sm text-slate-500">
                Certificate preview is unavailable.
              </p>
            </div>
          )}
        </div>

        {/* ================= MODAL FOOTER ================= */}

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 p-5 dark:border-slate-800">
          {certificate.credentialUrl && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              <ExternalLink size={16} />
              Verify Credential
            </a>
          )}

          {certificate.certificateUrl && (
            <a
              href={certificate.certificateUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <Download size={17} />
              Download Certificate
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

// ================= CERTIFICATE CARD =================

const CertificateCard = ({
  certificate,
  index = 0,
  showFeatured = true,
  showDescription = true,
  maxSkills = 5,
}) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  if (!certificate) return null;

  const Icon = iconMap[certificate.icon] || Award;

  const colors = colorMap[certificate.color] || colorMap.indigo;

  const skills = Array.isArray(certificate.skills) ? certificate.skills : [];

  const skillLimit = Math.max(0, maxSkills);

  const visibleSkills = skills.slice(0, skillLimit);

  const remainingSkills = skills.length - visibleSkills.length;

  const hasPreview = Boolean(certificate.image || certificate.certificateUrl);

  const issueDate =
    certificate.displayDate || formatDate(certificate.issueDate);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.4,
          delay: Math.min(index * 0.08, 0.4),
        }}
        whileHover={{ y: -4 }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >
        {/* ================= CERTIFICATE THUMBNAIL ================= */}

        <div
          className={`relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br ${colors.gradient}`}
        >
          {certificate.image ? (
            <img
              src={certificate.image}
              alt={`${certificate.title} certificate`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center gap-4 px-5 text-center">
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-2xl shadow-sm ${colors.icon}`}
              >
                <Icon size={40} strokeWidth={1.5} />
              </div>

              <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                {certificate.issuer}
              </span>
            </div>
          )}

          {/* Featured Badge */}

          {showFeatured && certificate.featured && (
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
              <Star size={13} fill="currentColor" />
              Featured
            </span>
          )}

          {/* Preview Button */}

          {hasPreview && (
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              aria-label={`Preview ${certificate.title}`}
              className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 text-slate-700 shadow-md backdrop-blur-sm transition hover:bg-indigo-600 hover:text-white dark:bg-slate-900/90 dark:text-slate-300"
            >
              <Eye size={20} />
            </button>
          )}
        </div>

        {/* ================= CERTIFICATE CONTENT ================= */}

        <div className="flex flex-1 flex-col p-6">
          {/* Category */}

          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-md px-3 py-1.5 text-xs font-semibold ${colors.badge}`}
            >
              {certificate.category || "Certification"}
            </span>

            {certificate.type && (
              <span className="rounded-md bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {certificate.type}
              </span>
            )}
          </div>

          {/* Certificate Title */}

          <h3 className="text-xl font-bold leading-snug text-slate-900 dark:text-white">
            {certificate.title}
          </h3>

          {/* ================= ISSUER INFORMATION ================= */}

          <div className="mt-4 flex items-center gap-3">
            {certificate.issuerLogo ? (
              <img
                src={certificate.issuerLogo}
                alt={`${certificate.issuer} logo`}
                loading="lazy"
                className="h-10 w-10 rounded-lg border border-slate-200 bg-white object-contain p-1 dark:border-slate-700"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                <Building2
                  size={19}
                  className="text-slate-500 dark:text-slate-400"
                />
              </div>
            )}

            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Issued by
              </p>

              {certificate.issuerUrl ? (
                <a
                  href={certificate.issuerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-slate-800 transition hover:text-indigo-600 dark:text-slate-200 dark:hover:text-indigo-400"
                >
                  {certificate.issuer}

                  <ExternalLink size={12} />
                </a>
              ) : (
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {certificate.issuer}
                </p>
              )}
            </div>
          </div>

          {/* ================= ISSUE DATE ================= */}

          {issueDate && (
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <CalendarDays size={16} />
              Issued {issueDate}
            </div>
          )}

          {certificate.expiryDate && (
            <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <CalendarDays size={14} />
              Expires {formatDate(certificate.expiryDate)}
            </div>
          )}

          {/* ================= DESCRIPTION ================= */}

          {showDescription && certificate.description && (
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {certificate.description}
            </p>
          )}

          {/* ================= CREDENTIAL ID ================= */}

          {certificate.credentialId && (
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50">
              <p className="mb-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                Credential ID
              </p>

              <p className="break-all font-mono text-xs text-slate-700 dark:text-slate-300">
                {certificate.credentialId}
              </p>
            </div>
          )}

          {/* ================= SKILLS ACQUIRED ================= */}

          {skills.length > 0 && (
            <div className="mb-6 mt-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Skills & Knowledge
              </p>

              <div className="flex flex-wrap gap-2">
                {visibleSkills.map((skill, skillIndex) => (
                  <span
                    key={`${skill}-${skillIndex}`}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {skill}
                  </span>
                ))}

                {remainingSkills > 0 && (
                  <span
                    title={skills.slice(skillLimit).join(", ")}
                    className="rounded-md bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                  >
                    +{remainingSkills} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* ================= CERTIFICATE ACTIONS ================= */}

          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            {certificate.credentialUrl && (
              <a
                href={certificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
              >
                <BadgeCheck size={16} />
                Verify Credential
              </a>
            )}

            {hasPreview && (
              <button
                type="button"
                onClick={() => setIsPreviewOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <Eye size={16} />
                View Certificate
              </button>
            )}

            {certificate.certificateUrl && (
              <a
                href={certificate.certificateUrl}
                download
                title="Download certificate"
                aria-label={`Download ${certificate.title}`}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-indigo-400"
              >
                <Download size={17} />
              </a>
            )}

            {!hasPreview && !certificate.credentialUrl && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Award size={16} />
                Certificate document not uploaded
              </div>
            )}
          </div>
        </div>
      </motion.article>

      {/* ================= CERTIFICATE PREVIEW MODAL ================= */}

      <AnimatePresence>
        {isPreviewOpen && hasPreview && (
          <CertificatePreview
            certificate={certificate}
            onClose={() => setIsPreviewOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default CertificateCard;

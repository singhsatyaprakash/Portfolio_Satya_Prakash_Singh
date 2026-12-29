import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Trophy,
  Award,
  Medal,
  Code2,
  GraduationCap,
  CalendarDays,
  ExternalLink,
  ArrowRight,
  Cloud,
  Database,
  BookOpen,
  Download,
  TrendingUp,
  Globe,
  X,
  Image,
} from "lucide-react";

// ================= CERTIFICATIONS DATA =====================

// Add certificate images, PDF files and verification URLs
// when they become available.

const certificates = [
  {
    id: 1,
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Skill Builder",
    date: "March 2025",
    category: "Cloud Computing",
    icon: Cloud,
    description:
      "Completed foundational training in AWS cloud computing, core cloud services and cloud infrastructure concepts.",
    skills: [
      "AWS",
      "Cloud Computing",
      "Cloud Infrastructure",
      "Cloud Security",
    ],
    image: "",
    certificateUrl: "",
    verificationUrl: "",
  },
  {
    id: 2,
    title: "MongoDB Developer's Toolkit",
    issuer: "GeeksforGeeks",
    date: "February 2025",
    category: "Database",
    icon: Database,
    description:
      "Completed training focused on MongoDB fundamentals, NoSQL databases and database-driven application development.",
    skills: ["MongoDB", "NoSQL", "Database Management", "CRUD Operations"],
    image: "",
    certificateUrl: "",
    verificationUrl: "",
  },
  {
    id: 3,
    title: "Software Design and Development",
    issuer: "NPTEL - IIT Bombay",
    date: "July 2024",
    category: "Software Engineering",
    icon: BookOpen,
    description:
      "Completed coursework focused on software engineering, software design principles and development methodologies.",
    skills: [
      "Software Engineering",
      "Software Design",
      "Development Methodologies",
    ],
    image: "",
    certificateUrl: "",
    verificationUrl: "",
  },
];

// ================= ACHIEVEMENTS DATA =================

const achievements = [
  {
    id: 1,
    title: "GATE 2026 Qualified",
    organization: "Graduate Aptitude Test in Engineering",
    date: "2026",
    category: "Academic",
    icon: GraduationCap,
    description:
      "Qualified GATE 2026, marking a significant milestone in my academic and technical journey.",
    highlights: [
      "Computer Science Fundamentals",
      "Analytical Skills",
      "Problem Solving",
    ],
    image: "",
    verificationUrl: "",
  },
  {
    id: 2,
    title: "840+ LeetCode Problems Solved",
    organization: "LeetCode",
    date: "",
    category: "Competitive Programming",
    icon: Code2,
    description:
      "Solved more than 840 coding problems covering data structures, algorithms and various problem-solving techniques.",
    highlights: [
      "Data Structures",
      "Algorithms",
      "Dynamic Programming",
      "Graph Algorithms",
    ],
    image: "",
    verificationUrl: "",
  },
  {
    id: 3,
    title: "LeetCode Contest Rating - 1600",
    organization: "LeetCode",
    date: "",
    category: "Competitive Programming",
    icon: TrendingUp,
    description:
      "Achieved a contest rating of 1600 through participation in competitive programming contests.",
    highlights: [
      "Competitive Programming",
      "Algorithmic Thinking",
      "Time-Constrained Problem Solving",
    ],
    image: "",
    verificationUrl: "",
  },
  {
    id: 4,
    title: "LeetCode Global Rank - 58,731",
    organization: "LeetCode",
    date: "",
    category: "Competitive Programming",
    icon: Globe,
    description:
      "Achieved a global ranking of 58,731 on LeetCode through consistent coding practice and problem-solving.",
    highlights: ["Consistency", "Programming", "Problem Solving"],
    image: "",
    verificationUrl: "",
  },
];

// ================= STATISTICS DATA =================

// LeetCode statistics are based on the resume snapshot.
// Update these values as your profile progresses.

const statistics = [
  {
    value: "840+",
    label: "Problems Solved",
    icon: Code2,
  },
  {
    value: "1600",
    label: "Contest Rating",
    icon: TrendingUp,
  },
  {
    value: "58,731",
    label: "Global Rank",
    icon: Globe,
  },
  {
    value: certificates.length,
    label: "Certifications & Training",
    icon: Award,
  },
];

// ================= CERTIFICATE CARD =================

const CertificateCard = ({ certificate, onPreview }) => {
  const Icon = certificate.icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Certificate Image */}

      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-100 to-slate-100 dark:from-indigo-950 dark:to-slate-800">
        {certificate.image ? (
          <button
            type="button"
            onClick={() => onPreview(certificate)}
            aria-label={`Preview ${certificate.title}`}
            className="group relative h-full w-full"
          >
            <img
              src={certificate.image}
              alt={certificate.title}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
            />

            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-900">
                <Image size={17} />
                View Certificate
              </span>
            </div>
          </button>
        ) : (
          <Icon
            size={75}
            strokeWidth={1.3}
            className="text-indigo-500 dark:text-indigo-400"
          />
        )}

        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
          {certificate.category}
        </span>
      </div>

      {/* Certificate Content */}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <CalendarDays size={16} />

          {certificate.date}
        </div>

        <h3 className="mt-4 text-xl font-bold">{certificate.title}</h3>

        <p className="mt-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          {certificate.issuer}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {certificate.description}
        </p>

        {/* Skills */}

        <div className="mt-5 flex flex-wrap gap-2">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Certificate Actions */}

        {(certificate.image ||
          certificate.certificateUrl ||
          certificate.verificationUrl) && (
          <div className="mt-auto pt-6">
            <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
              {certificate.image && (
                <button
                  type="button"
                  onClick={() => onPreview(certificate)}
                  className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                  <Award size={17} />
                  View
                </button>
              )}

              {certificate.certificateUrl && (
                <a
                  href={certificate.certificateUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
                >
                  <Download size={17} />
                  Download
                </a>
              )}

              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
                >
                  <ExternalLink size={16} />
                  Verify
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
};

// ================= ACHIEVEMENT CARD =================

const AchievementCard = ({ achievement, index }) => {
  const Icon = achievement.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
      }}
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 md:p-8"
    >
      {/* Achievement Header */}

      <div className="flex items-start justify-between gap-4">
        <div className="rounded-xl bg-indigo-100 p-4 dark:bg-indigo-500/10">
          <Icon size={30} className="text-indigo-600 dark:text-indigo-400" />
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {achievement.category}
        </span>
      </div>

      {/* Achievement Details */}

      <h3 className="mt-6 text-xl font-bold md:text-2xl">
        {achievement.title}
      </h3>

      <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
        {achievement.organization}
      </p>

      {achievement.date && (
        <div className="mt-3 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <CalendarDays size={16} />

          {achievement.date}
        </div>
      )}

      <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
        {achievement.description}
      </p>

      {/* Achievement Image */}

      {achievement.image && (
        <img
          src={achievement.image}
          alt={achievement.title}
          loading="lazy"
          className="mt-5 w-full rounded-xl border border-slate-200 object-contain dark:border-slate-800"
        />
      )}

      {/* Highlights */}

      <div className="mt-5 flex flex-wrap gap-2">
        {achievement.highlights.map((highlight) => (
          <span
            key={highlight}
            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            {highlight}
          </span>
        ))}
      </div>

      {achievement.verificationUrl && (
        <a
          href={achievement.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
        >
          View Achievement
          <ExternalLink size={16} />
        </a>
      )}
    </motion.article>
  );
};

// ================= CERTIFICATE PREVIEW =================

const CertificatePreview = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={certificate.title}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Escape") onClose();
        }}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
      >
        {/* Modal Header */}

        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {certificate.title}
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {certificate.issuer}
            </p>
          </div>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close certificate preview"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={24} />
          </button>
        </div>

        {/* Certificate Image */}

        <div className="p-4">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="max-h-[65vh] w-full rounded-lg object-contain"
          />
        </div>

        {/* Modal Footer */}

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-200 p-5 dark:border-slate-800">
          {certificate.certificateUrl && (
            <a
              href={certificate.certificateUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              <Download size={17} />
              Download Certificate
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ================= ACHIEVEMENTS PAGE =================

const Achievements = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const categories = [
    "All",
    ...new Set(certificates.map((certificate) => certificate.category)),
  ];

  const filteredCertificates = certificates.filter(
    (certificate) =>
      activeCategory === "All" || certificate.category === activeCategory,
  );

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* ================= PAGE HEADER ================= */}

      <section className="border-b border-slate-200 bg-slate-50 px-6 py-16 text-center dark:border-slate-800 dark:bg-slate-900/50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Milestones & Recognition
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Achievements & Certifications
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            A collection of my academic achievements, professional
            certifications, technical accomplishments and competitive
            programming milestones.
          </p>
        </motion.div>
      </section>

      {/* ================= STATISTICS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900"
              >
                <Icon
                  size={28}
                  className="mb-3 text-indigo-600 dark:text-indigo-400"
                />

                <h2 className="text-3xl font-bold">{item.value}</h2>

                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= ACHIEVEMENTS SECTION ================= */}

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="mb-10">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
              <Trophy
                size={27}
                className="text-indigo-600 dark:text-indigo-400"
              />
            </div>

            <h2 className="text-3xl font-bold">Major Achievements</h2>
          </div>

          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Important accomplishments throughout my academic and technical
            journey.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              index={index}
            />
          ))}
        </div>
      </section>

      {/* ================= CERTIFICATIONS SECTION ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                <Award
                  size={28}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              </div>

              <h2 className="text-3xl font-bold">Certifications & Training</h2>
            </div>

            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Professional courses and learning programs completed to strengthen
              my technical knowledge.
            </p>
          </div>

          {/* Certificate Category Filters */}

          <div className="mb-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p
            aria-live="polite"
            className="mb-6 text-sm text-slate-500 dark:text-slate-400"
          >
            Showing {filteredCertificates.length} of {certificates.length}{" "}
            certifications
          </p>

          {/* Certificate Cards */}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCertificates.map((certificate) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                onPreview={setSelectedCertificate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPETITIVE PROGRAMMING ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">
            <Code2 size={32} className="text-indigo-600 dark:text-indigo-400" />
          </div>

          <h2 className="text-3xl font-bold md:text-4xl">
            Competitive Programming
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            Strengthening my algorithmic thinking and problem-solving abilities
            through consistent coding practice.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-3">
                <Code2
                  size={35}
                  className="text-indigo-600 dark:text-indigo-400"
                />

                <h3 className="text-2xl font-bold">LeetCode</h3>
              </div>

              <p className="mt-3 text-slate-600 dark:text-slate-400">
                Data Structures, Algorithms and Competitive Programming.
              </p>
            </div>

            <span className="w-fit rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
              Coding Practice
            </span>
          </div>

          {/* LeetCode Statistics */}

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                value: "840+",
                label: "Problems Solved",
                icon: Code2,
              },
              {
                value: "1600",
                label: "Contest Rating",
                icon: Medal,
              },
              {
                value: "58,731",
                label: "Global Rank",
                icon: Globe,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-slate-50 p-6 text-center dark:bg-slate-800/60"
                >
                  <Icon
                    size={26}
                    className="mx-auto mb-4 text-indigo-600 dark:text-indigo-400"
                  />

                  <h4 className="text-3xl font-bold">{item.value}</h4>

                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Problem-Solving Areas */}

          <div className="mt-8">
            <h4 className="mb-4 font-semibold">Problem-Solving Areas</h4>

            <div className="flex flex-wrap gap-3">
              {[
                "Arrays",
                "Strings",
                "Linked Lists",
                "Stacks & Queues",
                "Trees",
                "Graphs",
                "Dynamic Programming",
                "Greedy Algorithms",
                "Backtracking",
                "Binary Search",
                "Recursion",
                "Segment Trees",
              ].map((topic) => (
                <span
                  key={topic}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTINUOUS LEARNING ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <BookOpen
            size={40}
            className="mx-auto mb-5 text-indigo-600 dark:text-indigo-400"
          />

          <h2 className="text-3xl font-bold">Learning Never Stops</h2>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            Every certification, achievement and solved problem represents
            another step toward becoming a better engineer. This collection will
            continue to grow throughout my professional journey.
          </p>

          <Link
            to="/journey"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400"
          >
            Explore My Journey
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ================= RESUME CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-indigo-600 px-6 py-14 text-center text-white">
          <Trophy size={42} className="mx-auto mb-5" />

          <h2 className="text-3xl font-bold md:text-4xl">
            Explore My Professional Profile
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-indigo-100">
            Discover more about my technical expertise, educational background,
            projects and professional accomplishments.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/Satya_Prakash_Singh_Resume.pdf"
              download="Satya_Prakash_Singh_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
            >
              <Download size={18} />
              Download Resume
            </a>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              View Projects
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CERTIFICATE PREVIEW MODAL ================= */}

      {selectedCertificate && (
        <CertificatePreview
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </div>
  );
};

export default Achievements;

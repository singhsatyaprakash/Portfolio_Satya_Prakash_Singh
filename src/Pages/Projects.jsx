import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  GitFork,
  ExternalLink,
  ArrowRight,
  Search,
  LayoutGrid,
  GitBranch,
  CalendarDays,
  FolderCode,
  Cloud,
  HeartPulse,
  ShieldCheck,
  BrainCircuit,
  CheckCircle2,
  Clock,
  Code2,
} from "lucide-react";

// ================= REUSABLE PROJECT CARD =================

const ProjectCard = ({ project }) => {
  const Icon = project.icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Project Image */}

      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-linear-to-br from-indigo-100 to-slate-100 dark:from-indigo-950 dark:to-slate-800">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <Icon
            size={75}
            strokeWidth={1.3}
            className="text-indigo-500 dark:text-indigo-400"
          />
        )}

        {/* Project Status */}

        <div className="absolute left-4 top-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              project.status === "Ongoing"
                ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
            }`}
          >
            {project.status === "Ongoing" ? (
              <Clock size={13} />
            ) : (
              <CheckCircle2 size={13} />
            )}

            {project.status}
          </span>
        </div>

        {project.featured && (
          <span className="absolute right-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-medium text-white">
            Featured
          </span>
        )}
      </div>

      {/* Project Information */}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <CalendarDays size={15} />

          {project.duration}
        </div>

        <h2 className="mt-4 text-2xl font-bold">{project.title}</h2>

        <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-400">
          {project.subtitle}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        {/* Project Highlights */}

        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold">Key Highlights</h3>

          <ul className="space-y-2">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400"
              >
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-indigo-500"
                />

                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400"
            >
              {technology}
            </span>
          ))}
        </div>

        {/* Project Links */}

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
              >
                <GitFork size={17} />
                GitHub
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}

            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              View Details
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  // Later, this data will be moved to data/projects.json.

  const projects = [
    {
      id: 1,
      slug: "yogsphere",
      title: "YogSphere",
      subtitle: "Digital Ecosystem for Yoga Education",
      description:
        "A digital yoga education platform for managing online courses, structured learning content, scalable video delivery and automated student certification.",
      categories: ["Full Stack", "Cloud"],
      technologies: [
        "AWS S3",
        "CloudFront",
        "Web Development",
        "Certificate Automation",
      ],
      startDate: "2026-05",
      endDate: null,
      duration: "May 2026 - Present",
      status: "Ongoing",
      featured: true,
      icon: Cloud,
      github: "",
      live: "",
      image: "",
      highlights: [
        "Scalable video storage and delivery",
        "Automated certificate generation",
        "Certificate verification system",
        "Structured online learning content",
      ],
    },
    {
      id: 2,
      slug: "arogyam",
      title: "Arogyam",
      subtitle: "Digital Healthcare Platform",
      description:
        "A full-stack MERN healthcare platform providing appointment booking, real-time messaging and video consultations between doctors and patients.",
      categories: ["Full Stack", "Real-Time Applications"],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "WebRTC",
        "PeerJS",
        "JWT",
      ],
      startDate: "2026-01",
      endDate: "2026-05",
      duration: "January 2026 - May 2026",
      status: "Completed",
      featured: true,
      icon: HeartPulse,
      github: "",
      live: "",
      image: "",
      highlights: [
        "Doctor appointment booking",
        "Real-time messaging",
        "Video consultations",
        "Role-based access control",
      ],
    },
    {
      id: 3,
      slug: "smart-vote",
      title: "Smart Vote",
      subtitle: "Face Recognition Voting System",
      description:
        "An online voting platform that uses real-time face recognition to verify voter identity and prevent duplicate voting.",
      categories: ["Full Stack", "AI & ML"],
      technologies: [
        "Tailwind CSS",
        "MongoDB Atlas",
        "OpenCV",
        "DNN Face Recognition",
        "REST APIs",
      ],
      startDate: "2025-02",
      endDate: "2025-05",
      duration: "February 2025 - May 2025",
      status: "Completed",
      featured: true,
      icon: ShieldCheck,
      github: "",
      live: "",
      image: "",
      highlights: [
        "Real-time face recognition",
        "Over 95% authentication accuracy in testing",
        "Tested with 50+ simulated users",
        "Duplicate voting prevention",
      ],
    },
    {
      id: 4,
      slug: "resume-job-categorization",
      title: "AI-Powered Resume Job Categorization",
      subtitle: "Machine Learning Recruitment Solution",
      description:
        "An AI-powered application that analyzes resumes and automatically classifies them into relevant job categories using machine learning.",
      categories: ["AI & ML"],
      technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"],
      startDate: "2024-09",
      endDate: "2024-12",
      duration: "September 2024 - December 2024",
      status: "Completed",
      featured: false,
      icon: BrainCircuit,
      github: "",
      live: "",
      image: "",
      highlights: [
        "98% reported classification accuracy",
        "Automated resume categorization",
        "Machine learning-based classification",
        "Recruitment workflow assistance",
      ],
    },
  ];

  const categories = [
    "All",
    ...new Set(projects.flatMap((project) => project.categories)),
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = projects
    .filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.categories.includes(activeCategory);

      const matchesSearch = [
        project.title,
        project.subtitle,
        project.description,
        ...project.technologies,
        ...project.categories,
      ].some((value) => value.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => b.startDate.localeCompare(a.startDate));

  const completedProjects = projects.filter(
    (project) => project.status === "Completed",
  ).length;

  const ongoingProjects = projects.filter(
    (project) => project.status === "Ongoing",
  ).length;

  const totalTechnologies = new Set(
    projects.flatMap((project) => project.technologies),
  ).size;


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
            My Development Portfolio
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Projects & Innovations
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            Explore the applications, experiments and software solutions I have
            developed throughout my engineering journey.
          </p>
        </motion.div>
      </section>

      {/* ================= PROJECT STATISTICS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              value: projects.length,
              label: "Total Projects",
              icon: FolderCode,
            },
            {
              value: completedProjects,
              label: "Completed",
              icon: CheckCircle2,
            },
            {
              value: ongoingProjects,
              label: "Ongoing",
              icon: Clock,
            },
            {
              value: totalTechnologies,
              label: "Technologies Used",
              icon: Code2,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-6 text-center dark:border-slate-800 dark:bg-slate-900"
              >
                <Icon
                  size={27}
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

      {/* ================= PROJECT FILTERS ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 space-y-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            {/* Search Bar */}

            <div className="relative w-full max-w-md">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search projects or technologies..."
                aria-label="Search projects"
                className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900"
              />
            </div>

            {/* View Mode Toggle */}

            <div className="inline-flex w-fit rounded-lg border border-slate-200 p-1 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
                  viewMode === "grid"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:text-indigo-500 dark:text-slate-400"
                }`}
              >
                <LayoutGrid size={17} />
                Grid
              </button>

              <button
                type="button"
                onClick={() => setViewMode("timeline")}
                aria-pressed={viewMode === "timeline"}
                className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition ${
                  viewMode === "timeline"
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:text-indigo-500 dark:text-slate-400"
                }`}
              >
                <GitBranch size={17} />
                Timeline
              </button>
            </div>
          </div>

          {/* Category Buttons */}

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>

        {/* ================= NO RESULTS ================= */}

        {filteredProjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
            <FolderCode size={45} className="mx-auto mb-4 text-slate-400" />

            <h2 className="text-xl font-semibold">No Projects Found</h2>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Try searching for another project or technology.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white transition hover:bg-indigo-700"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === "grid" ? (
          /* ================= GRID VIEW ================= */

          <div className="grid items-stretch gap-8 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          /* ================= TIMELINE VIEW ================= */

          <div className="mx-auto max-w-4xl">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold">Project Timeline</h2>

              <p className="mt-3 text-slate-600 dark:text-slate-400">
                A chronological journey of my development projects.
              </p>
            </div>

            <div className="relative ml-5 border-l-2 border-indigo-200 dark:border-indigo-900">
              {filteredProjects.map((project) => {
                const Icon = project.icon;

                return (
                  <div
                    key={project.id}
                    className="relative mb-12 pl-8 last:mb-0 sm:pl-12"
                  >
                    {/* Timeline Marker */}

                    <div className="absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md">
                      <Icon size={20} />
                    </div>

                    {/* Timeline Date */}

                    <div className="mb-4">
                      <p className="font-semibold text-indigo-600 dark:text-indigo-400">
                        {project.duration}
                      </p>
                    </div>

                    {/* Reusable Project Card */}

                    <ProjectCard project={project} />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ================= FUTURE PROJECTS ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">
            <GitBranch
              size={32}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>

          <h2 className="text-3xl font-bold">The Journey Continues</h2>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            This portfolio will continue to evolve as I build new applications,
            explore emerging technologies and work on challenging engineering
            problems.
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

      {/* ================= CONTACT CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-indigo-600 px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold md:text-4xl">
            Have a Project in Mind?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-indigo-100">
            I am interested in exploring new ideas, collaborating on projects
            and solving meaningful engineering challenges.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Let's Connect
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Projects;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  GitFork,
  BriefcaseBusiness,
  Mail,
  Code2,
  ArrowRight,
  Download,
  Cloud,
  Container,
  BrainCircuit,
  GraduationCap,
  Trophy,
  FolderCode,
} from "lucide-react";

const Home = () => {
  const stats = [
    {
      value: "8.83",
      label: "CGPA",
      icon: GraduationCap,
    },
    {
      value: "840+",
      label: "DSA Problems",
      icon: Code2,
    },
    {
      value: "4+",
      label: "Projects",
      icon: FolderCode,
    },
    {
      value: "2026",
      label: "GATE Qualified",
      icon: Trophy,
    },
  ];

  const expertise = [
    {
      title: "Full Stack Development",
      description: "Building scalable and responsive web applications.",
      icon: Code2,
    },
    {
      title: "Cloud Infrastructure",
      description: "Exploring AWS, cloud storage and scalable infrastructure.",
      icon: Cloud,
    },
    {
      title: "DevOps",
      description: "Working with Docker, CI/CD and infrastructure automation.",
      icon: Container,
    },
    {
      title: "AI & LLM",
      description:
        "Exploring RAG, Agentic AI, MCP and intelligent applications.",
      icon: BrainCircuit,
    },
  ];

  const featuredProjects = [
    {
      id: 1,
      title: "YogSphere",
      slug: "yogsphere",
      description:
        "A digital ecosystem for yoga education, video learning and automated certification.",
      technologies: ["AWS S3", "CloudFront"],
    },
    {
      id: 2,
      title: "Arogyam",
      slug: "arogyam",
      description:
        "A digital healthcare platform with appointment booking, real-time chat and video consultations.",
      technologies: ["MERN", "Socket.IO", "WebRTC"],
    },
  ];

  // Add your actual profile URLs here.
  const socialLinks = [
    {
      name: "GitHub",
      url: "",
      icon: GitFork,
    },
    {
      name: "LinkedIn",
      url: "",
      icon: BriefcaseBusiness,
    },
    {
      name: "LeetCode",
      url: "",
      icon: Code2,
    },
    {
      name: "Email",
      url: "mailto:singhsatyaprakash70675@gmail.com",
      icon: Mail,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* ================= HERO SECTION ================= */}

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:py-28">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Hello, I'm
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Satya Prakash
            <span className="block text-indigo-600 dark:text-indigo-400">
              Singh
            </span>
          </h1>

          <h2 className="mt-5 text-xl font-medium text-slate-600 dark:text-slate-300">
            Software Developer | Cloud & AI Enthusiast
          </h2>

          <p className="mt-6 max-w-xl leading-relaxed text-slate-600 dark:text-slate-400">
            A Computer Science and Engineering student passionate about building
            scalable software applications, exploring cloud infrastructure, and
            developing intelligent AI-powered solutions.
          </p>

          {/* Action Buttons */}

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
            >
              Explore Projects
              <ArrowRight size={18} />
            </Link>

            <a
              href="/Satya_Prakash_Singh_Resume.pdf"
              download
              className="flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}

          <div className="mt-8 flex gap-4">
            {socialLinks
              .filter((social) => social.url)
              .map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="rounded-lg border border-slate-200 p-3 transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-800"
                  >
                    <Icon size={21} />
                  </a>
                );
              })}
          </div>
        </motion.div>

        {/* Profile Image */}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-full bg-indigo-500/20 blur-2xl" />

            <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-full border-4 border-indigo-500 bg-slate-100 shadow-xl dark:bg-slate-900 md:h-80 md:w-80">
              <img
                src="/images/Satya_Prakash_Singh_Profile.jpg"
                alt="Satya Prakash Singh"
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= STATISTICS ================= */}

      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-3 text-center"
              >
                <Icon
                  size={26}
                  className="text-indigo-600 dark:text-indigo-400"
                />

                <h3 className="text-3xl font-bold">{stat.value}</h3>

                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= TECHNICAL EXPERTISE ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="font-semibold text-indigo-600 dark:text-indigo-400">
            WHAT I DO
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Technical Expertise
          </h2>

          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Technologies and domains I work with.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                whileHover={{ y: -5 }}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <Icon
                  size={32}
                  className="mb-5 text-indigo-600 dark:text-indigo-400"
                />

                <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400"
          >
            View All Skills
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}

      <section className="bg-slate-50 py-20 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">
              MY WORK
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Featured Projects
            </h2>

            <p className="mt-4 text-slate-600 dark:text-slate-400">
              A selection of applications I have developed.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                className="rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900"
              >
                <FolderCode
                  size={35}
                  className="mb-5 text-indigo-600 dark:text-indigo-400"
                />

                <h3 className="text-2xl font-bold">{project.title}</h3>

                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/projects/${project.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-medium text-indigo-600 dark:text-indigo-400"
                >
                  View Project
                  <ArrowRight size={17} />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
            >
              View All Projects
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-indigo-600 px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold md:text-4xl">
            Let's Build Something Together
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-indigo-100">
            Interested in collaborating, discussing technology, or exploring
            professional opportunities? Feel free to connect with me.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            <Mail size={19} />
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

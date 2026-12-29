import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Code2,
  Cloud,
  Container,
  BrainCircuit,
  Database,
  ShieldCheck,
  Cpu,
  Monitor,
  Search,
  ArrowRight,
  Layers,
  BookOpen,
} from "lucide-react";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const skillCategories = [
    {
      id: 1,
      title: "Programming Languages",
      category: "Programming",
      icon: Code2,
      description:
        "Programming languages used for software development and problem-solving.",
      skills: ["C", "C++", "JavaScript", "Python"],
    },
    {
      id: 2,
      title: "Web Development",
      category: "Development",
      icon: Monitor,
      description:
        "Technologies for building responsive and scalable web applications.",
      skills: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "REST APIs",
      ],
    },
    {
      id: 3,
      title: "Cloud & Infrastructure",
      category: "Cloud",
      icon: Cloud,
      description:
        "Cloud services, infrastructure management and scalable content delivery.",
      skills: [
        "Amazon Web Services",
        "AWS S3",
        "AWS CloudFront",
        "Infrastructure as Code",
        "Cloud Infrastructure",
      ],
    },
    {
      id: 4,
      title: "DevOps & Automation",
      category: "DevOps",
      icon: Container,
      description:
        "Development workflows, containerization and infrastructure automation.",
      skills: ["Docker", "CI/CD", "Git", "GitHub", "Infrastructure Automation"],
    },
    {
      id: 5,
      title: "Artificial Intelligence & LLM",
      category: "AI & ML",
      icon: BrainCircuit,
      description:
        "Machine learning, intelligent applications and modern AI technologies.",
      skills: [
        "Machine Learning",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "OpenCV",
        "LLM Fundamentals",
        "Prompt Engineering",
        "RAG",
        "Agentic AI",
        "MCP",
        "LLM Applications",
      ],
    },
    {
      id: 6,
      title: "Database Management",
      category: "Database",
      icon: Database,
      description:
        "Database technologies for structured and unstructured data management.",
      skills: ["MongoDB", "MongoDB Atlas", "SQL", "MySQL", "Amazon DynamoDB"],
    },
    {
      id: 7,
      title: "Security & Observability",
      category: "Security",
      icon: ShieldCheck,
      description:
        "Application security, access management and system observability.",
      skills: [
        "Authentication",
        "Authorization",
        "JWT",
        "RBAC",
        "Monitoring",
        "Logging",
        "Observability",
      ],
    },
    {
      id: 8,
      title: "Computer Science Fundamentals",
      category: "CS Fundamentals",
      icon: Cpu,
      description:
        "Core computer science concepts and problem-solving fundamentals.",
      skills: [
        "Data Structures",
        "Algorithms",
        "Object-Oriented Programming",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
      ],
    },
    {
      id: 9,
      title: "Real-Time Communication",
      category: "Development",
      icon: Layers,
      description:
        "Technologies for real-time messaging and communication systems.",
      skills: ["Socket.IO", "WebRTC", "PeerJS"],
    },
  ];

  const currentlyLearning = [
    {
      title: "System Design",
      description:
        "Exploring scalable architectures, distributed systems and design principles.",
    },
    {
      title: "Advanced Cloud Computing",
      description:
        "Expanding knowledge of cloud infrastructure and deployment strategies.",
    },
    {
      title: "Agentic AI & LLM Applications",
      description:
        "Exploring intelligent agents, RAG architectures and AI-powered workflows.",
    },
    {
      title: "DevOps & Infrastructure Automation",
      description:
        "Deepening knowledge of automated deployments and infrastructure management.",
    },
  ];

  const categories = [
    "All",
    ...new Set(skillCategories.map((item) => item.category)),
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = skillCategories
    .filter(
      (item) => activeCategory === "All" || item.category === activeCategory,
    )
    .map((item) => {
      const categoryMatches =
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery);

      return {
        ...item,
        skills:
          !normalizedQuery || categoryMatches
            ? item.skills
            : item.skills.filter((skill) =>
                skill.toLowerCase().includes(normalizedQuery),
              ),
      };
    })
    .filter((item) => item.skills.length > 0);

  const totalSkills = new Set(skillCategories.flatMap((item) => item.skills))
    .size;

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
            My Technical Toolkit
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Technical Skills
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            A collection of technologies, tools and computer science
            fundamentals that I use and explore throughout my development
            journey.
          </p>
        </motion.div>
      </section>

      {/* ================= SKILL STATISTICS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              value: `${totalSkills}+`,
              label: "Skills & Technologies",
              icon: Code2,
            },
            {
              value: skillCategories.length,
              label: "Technical Areas",
              icon: Layers,
            },
            {
              value: "840+",
              label: "DSA Problems Solved",
              icon: Cpu,
            },
            {
              value: "1600",
              label: "LeetCode Rating",
              icon: BrainCircuit,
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

      {/* ================= SEARCH AND FILTER ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 flex flex-col gap-5">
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
              placeholder="Search skills or technologies..."
              aria-label="Search technical skills"
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          {/* Category Filters */}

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
        </div>

        {/* ================= SKILL CARDS ================= */}

        {filteredCategories.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                  }}
                  whileHover={{ y: -4 }}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  {/* Card Header */}

                  <div className="flex items-center justify-between">
                    <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                      <Icon
                        size={27}
                        className="text-indigo-600 dark:text-indigo-400"
                      />
                    </div>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {item.skills.length} Skills
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold">{item.title}</h2>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>

                  {/* Skill Tags */}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* No Search Results */

          <div className="rounded-xl border border-dashed border-slate-300 py-20 text-center dark:border-slate-700">
            <Search size={40} className="mx-auto mb-4 text-slate-400" />

            <h3 className="text-xl font-semibold">No Skills Found</h3>

            <p className="mt-3 text-slate-500 dark:text-slate-400">
              Try searching for another technology or category.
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
        )}
      </section>

      {/* ================= CURRENTLY LEARNING ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">
              <BookOpen
                size={28}
                className="text-indigo-600 dark:text-indigo-400"
              />
            </div>

            <p className="font-semibold text-indigo-600 dark:text-indigo-400">
              CONTINUOUS LEARNING
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Learning Roadmap
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
              Technologies and engineering concepts I aim to explore further
              throughout my professional journey.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {currentlyLearning.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1,
                }}
                className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                  Learning Goal 0{index + 1}
                </span>

                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROJECT CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-indigo-600 px-6 py-14 text-center text-white">
          <h2 className="text-3xl font-bold md:text-4xl">Skills in Action</h2>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-indigo-100">
            Explore how I have applied these technologies to build practical
            applications and solve real-world problems.
          </p>

          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Explore My Projects
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Skills;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  MapPin,
  GraduationCap,
  CalendarDays,
  Download,
  ArrowRight,
  Code2,
  Cloud,
  Container,
  BrainCircuit,
  Target,
  BookOpen,
  Mail,
  School,
  University,
} from "lucide-react";

const About = () => {
  const education = [
    {
      id: 1,
      degree: "Bachelor of Technology",
      specialization: "Computer Science and Engineering",
      institute: "Graphic Era Hill University",
      location: "Dehradun, Uttarakhand",
      duration: "2023 - Present",
      score: "8.83 / 10 CGPA",
      icon: University,
    },
    {
      id: 2,
      degree: "Intermediate",
      specialization: "Class XII",
      institute: "Deoria Sr. Sec. School",
      location: "Deoria, Uttar Pradesh",
      duration: "2022",
      score: "87%",
      icon: School,
    },
    {
      id: 3,
      degree: "Matriculation",
      specialization: "Class X",
      institute: "Navjeevan Mission School",
      location: "Deoria, Uttar Pradesh",
      duration: "2020",
      score: "82.90%",
      icon: School,
    },
  ];

  const interests = [
    {
      id: 1,
      title: "Software Engineering",
      description:
        "Developing reliable, scalable and user-friendly software applications using modern technologies.",
      icon: Code2,
    },
    {
      id: 2,
      title: "Cloud Infrastructure",
      description:
        "Exploring AWS services, cloud architecture, scalable storage and content delivery systems.",
      icon: Cloud,
    },
    {
      id: 3,
      title: "DevOps & Automation",
      description:
        "Exploring containerization, CI/CD pipelines and infrastructure automation.",
      icon: Container,
    },
    {
      id: 4,
      title: "Artificial Intelligence",
      description:
        "Exploring machine learning, LLM applications, RAG, Agentic AI and MCP.",
      icon: BrainCircuit,
    },
  ];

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
            Get to know me
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">About Me</h1>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600 dark:text-slate-400">
            My background, educational journey, technical interests and
            professional aspirations.
          </p>
        </motion.div>
      </section>

      {/* ================= PERSONAL INTRODUCTION ================= */}

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-3">
        {/* Profile Image */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-xs">
            <div className="absolute -inset-2 rounded-2xl bg-indigo-500/20 blur-xl" />

            <img
              src="/images/Satya_Prakash_Singh_Profile.jpg"
              alt="Satya Prakash Singh"
              className="relative aspect-[4/5] w-full rounded-2xl border-2 border-indigo-500 object-cover object-center shadow-xl"
            />
          </div>
        </motion.div>

        {/* Introduction */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <p className="font-semibold text-indigo-600 dark:text-indigo-400">
            Who I Am
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Satya Prakash Singh
          </h2>

          <h3 className="mt-3 text-xl font-medium text-slate-600 dark:text-slate-300">
            Computer Science & Engineering Student
          </h3>

          <div className="mt-6 space-y-4 leading-relaxed text-slate-600 dark:text-slate-400">
            <p>
              I am a Computer Science and Engineering student at Graphic Era
              Hill University, Dehradun, with a strong interest in software
              development, cloud infrastructure, DevOps and artificial
              intelligence.
            </p>

            <p>
              I enjoy transforming ideas into practical software solutions. My
              development journey includes building full-stack applications,
              integrating cloud services, implementing real-time communication
              systems and exploring machine learning-based solutions.
            </p>

            <p>
              Alongside development, I actively practice data structures and
              algorithms to strengthen my problem-solving abilities and
              understanding of computer science fundamentals.
            </p>

            <p>
              I believe in continuous learning, experimentation and building
              technology that addresses real-world problems.
            </p>
          </div>

          {/* Personal Information */}

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <MapPin
                size={21}
                className="shrink-0 text-indigo-600 dark:text-indigo-400"
              />

              <div>
                <p className="text-xs text-slate-500">Hometown</p>

                <p className="font-medium">Deoria, Uttar Pradesh</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <GraduationCap
                size={22}
                className="shrink-0 text-indigo-600 dark:text-indigo-400"
              />

              <div>
                <p className="text-xs text-slate-500">Education</p>

                <p className="font-medium">B.Tech in CSE</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <University
                size={21}
                className="shrink-0 text-indigo-600 dark:text-indigo-400"
              />

              <div>
                <p className="text-xs text-slate-500">University</p>

                <p className="font-medium">Graphic Era Hill University</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BookOpen
                size={21}
                className="shrink-0 text-indigo-600 dark:text-indigo-400"
              />

              <div>
                <p className="text-xs text-slate-500">Academic Performance</p>

                <p className="font-medium">8.83 CGPA</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/Satya_Prakash_Singh_Resume.pdf"
              download="Satya_Prakash_Singh_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
            >
              <Download size={18} />
              Download Resume
            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
            >
              <Mail size={18} />
              Contact Me
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ================= EDUCATION TIMELINE ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-14 text-center">
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">
              MY EDUCATION
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Educational Journey
            </h2>

            <p className="mt-4 text-slate-600 dark:text-slate-400">
              The academic milestones that shaped my foundation.
            </p>
          </div>

          <div className="relative ml-5 border-l-2 border-indigo-200 dark:border-indigo-900">
            {education.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative mb-10 pl-8 last:mb-0"
                >
                  {/* Timeline Icon */}

                  <div className="absolute -left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md">
                    <Icon size={19} />
                  </div>

                  {/* Education Card */}

                  <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                        <CalendarDays size={15} />

                        {item.duration}
                      </span>

                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                        {item.score}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold">{item.degree}</h3>

                    <p className="mt-1 font-medium text-slate-700 dark:text-slate-300">
                      {item.specialization}
                    </p>

                    <p className="mt-3 text-slate-600 dark:text-slate-400">
                      {item.institute}
                    </p>

                    <div className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <MapPin size={15} />

                      {item.location}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PROFESSIONAL INTERESTS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="font-semibold text-indigo-600 dark:text-indigo-400">
            AREAS OF INTEREST
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Professional Interests
          </h2>

          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Domains I am passionate about exploring and working in.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -5 }}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-5 inline-flex rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                  <Icon
                    size={28}
                    className="text-indigo-600 dark:text-indigo-400"
                  />
                </div>

                <h3 className="text-lg font-semibold">{item.title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================= CAREER OBJECTIVE ================= */}

      <section className="bg-slate-50 py-16 dark:bg-slate-900/40">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-2xl border border-indigo-200 bg-white p-8 dark:border-indigo-900 dark:bg-slate-900 md:p-12">
            <div className="flex flex-col gap-6 md:flex-row">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">
                <Target
                  size={32}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold">Career Objective</h2>

                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                  My objective is to grow as a software engineer by developing
                  reliable, scalable and efficient software solutions while
                  continuously expanding my expertise in cloud computing, system
                  design, DevOps and artificial intelligence.
                </p>

                <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                  I aspire to contribute to meaningful engineering projects,
                  collaborate with talented professionals and solve real-world
                  challenges through technology.
                </p>

                <Link
                  to="/journey"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400"
                >
                  Explore My Journey
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Want to Know More?</h2>

        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Explore my technical skills, projects and achievements.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/skills"
            className="rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            Explore Skills
          </Link>

          <Link
            to="/projects"
            className="rounded-lg border border-slate-300 px-6 py-3 font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
          >
            View Projects
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;

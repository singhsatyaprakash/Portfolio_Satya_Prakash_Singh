
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  GraduationCap,
  Briefcase,
  Code2,
  Trophy,
  Award,
  CalendarDays,
  MapPin,
  ArrowRight,
  Download,
  GitBranch,
  School,
  University,
  Cloud,
  BrainCircuit,
  HeartPulse,
  ShieldCheck,
  Target,
  Rocket,
  CheckCircle2,
  Clock,
} from "lucide-react";

// ================= JOURNEY DATA =================

// Later, this data will be moved to separate JSON files.
// Upcoming career milestones can be added to this array.

const milestones = [
  {
    id: 1,
    year: "2026",
    date: "May 2026 - Present",
    sortDate: "2026-05",
    title: "YogSphere",
    subtitle: "Digital Ecosystem for Yoga Education",
    category: "Projects",
    location: "",
    status: "Ongoing",
    icon: Cloud,
    description:
      "Developing a digital yoga education platform with structured learning content, cloud-based video delivery and automated student certification.",
    highlights: [
      "AWS S3 and CloudFront integration",
      "Automated certificate generation",
      "Certificate verification system",
    ],
    link: "/projects/yogsphere",
  },
  {
    id: 2,
    year: "2026",
    date: "2026",
    sortDate: "2026-04",
    title: "GATE 2026 Qualified",
    subtitle: "Graduate Aptitude Test in Engineering",
    category: "Achievements",
    location: "India",
    status: "Completed",
    icon: Trophy,
    description:
      "Qualified GATE 2026, marking an important milestone in my academic and technical journey.",
    highlights: [
      "Computer science fundamentals",
      "Analytical and problem-solving skills",
    ],
    link: "/achievements",
  },
  {
    id: 3,
    year: "2026",
    date: "January 2026 - May 2026",
    sortDate: "2026-01",
    title: "Arogyam",
    subtitle: "Digital Healthcare Platform",
    category: "Projects",
    location: "",
    status: "Completed",
    icon: HeartPulse,
    description:
      "Developed a full-stack healthcare platform integrating appointment booking, real-time messaging and video consultations.",
    highlights: [
      "MERN Stack",
      "Socket.IO and WebRTC",
      "JWT authentication and RBAC",
    ],
    link: "/projects/arogyam",
  },
  {
    id: 4,
    year: "2025",
    date: "March 2025",
    sortDate: "2025-03",
    title: "AWS Cloud Practitioner Essentials",
    subtitle: "AWS Skill Builder",
    category: "Certifications",
    location: "Online",
    status: "Completed",
    icon: Cloud,
    description:
      "Completed AWS Cloud Practitioner Essentials training to strengthen my understanding of cloud computing and AWS services.",
    highlights: [
      "Cloud computing fundamentals",
      "AWS core services",
      "Cloud security concepts",
    ],
    link: "/achievements",
  },
  {
    id: 5,
    year: "2025",
    date: "February 2025 - May 2025",
    sortDate: "2025-02",
    title: "Smart Vote",
    subtitle: "Face Recognition Voting System",
    category: "Projects",
    location: "",
    status: "Completed",
    icon: ShieldCheck,
    description:
      "Developed a face recognition-based voting prototype to authenticate voters and prevent duplicate voting.",
    highlights: [
      "Over 95% authentication accuracy in testing",
      "50+ simulated test users",
      "Biometric authentication",
    ],
    link: "/projects/smart-vote",
  },
  {
    id: 6,
    year: "2025",
    date: "February 2025",
    sortDate: "2025-02",
    title: "MongoDB Developer's Toolkit",
    subtitle: "GeeksforGeeks",
    category: "Certifications",
    location: "Online",
    status: "Completed",
    icon: Award,
    description:
      "Completed MongoDB training to strengthen my understanding of NoSQL databases and database-driven applications.",
    highlights: [
      "MongoDB fundamentals",
      "Document-based databases",
      "Database operations",
    ],
    link: "/achievements",
  },
  {
    id: 7,
    year: "2024",
    date: "September 2024 - December 2024",
    sortDate: "2024-09",
    title: "AI-Powered Resume Job Categorization",
    subtitle: "Machine Learning Application",
    category: "Projects",
    location: "",
    status: "Completed",
    icon: BrainCircuit,
    description:
      "Developed a machine learning application to automatically classify resumes into relevant job categories.",
    highlights: [
      "98% reported classification accuracy",
      "Natural language processing",
      "Machine learning classification",
    ],
    link: "/projects/resume-job-categorization",
  },
  {
    id: 8,
    year: "2024",
    date: "July 2024",
    sortDate: "2024-07",
    title: "Software Design and Development",
    subtitle: "NPTEL - IIT Bombay",
    category: "Certifications",
    location: "Online",
    status: "Completed",
    icon: Award,
    description:
      "Completed coursework focused on software design and development concepts.",
    highlights: [
      "Software engineering fundamentals",
      "Software design principles",
      "Development methodologies",
    ],
    link: "/achievements",
  },
  {
    id: 9,
    year: "2023",
    date: "2023 - Present",
    sortDate: "2023",
    title: "Bachelor of Technology",
    subtitle: "Graphic Era Hill University",
    category: "Education",
    location: "Dehradun, Uttarakhand",
    status: "Ongoing",
    icon: University,
    description:
      "Pursuing a Bachelor of Technology in Computer Science and Engineering while developing technical expertise through coursework and practical projects.",
    highlights: [
      "Computer Science and Engineering",
      "8.83 / 10 CGPA",
      "Software development and problem-solving",
    ],
    link: "/about",
  },
  {
    id: 10,
    year: "2022",
    date: "2022",
    sortDate: "2022",
    title: "Intermediate Education",
    subtitle: "Deoria Sr. Sec. School",
    category: "Education",
    location: "Deoria, Uttar Pradesh",
    status: "Completed",
    icon: School,
    description:
      "Completed senior secondary education, establishing the academic foundation for my engineering journey.",
    highlights: [
      "Class XII",
      "87% Academic Score",
    ],
    link: "",
  },
  {
    id: 11,
    year: "2020",
    date: "2020",
    sortDate: "2020",
    title: "Matriculation",
    subtitle: "Navjeevan Mission School",
    category: "Education",
    location: "Deoria, Uttar Pradesh",
    status: "Completed",
    icon: School,
    description:
      "Completed secondary school education, marking an early milestone in my academic journey.",
    highlights: [
      "Class X",
      "82.90% Academic Score",
    ],
    link: "",
  },
];

// ================= CATEGORY CONFIGURATION =================

const categoryConfig = {
  Education: {
    icon: GraduationCap,
    color: "text-blue-600 dark:text-blue-400",
    background: "bg-blue-100 dark:bg-blue-500/10",
    marker: "bg-blue-600",
  },
  Experience: {
    icon: Briefcase,
    color: "text-violet-600 dark:text-violet-400",
    background: "bg-violet-100 dark:bg-violet-500/10",
    marker: "bg-violet-600",
  },
  Projects: {
    icon: Code2,
    color: "text-indigo-600 dark:text-indigo-400",
    background: "bg-indigo-100 dark:bg-indigo-500/10",
    marker: "bg-indigo-600",
  },
  Certifications: {
    icon: Award,
    color: "text-emerald-600 dark:text-emerald-400",
    background: "bg-emerald-100 dark:bg-emerald-500/10",
    marker: "bg-emerald-600",
  },
  Achievements: {
    icon: Trophy,
    color: "text-amber-600 dark:text-amber-400",
    background: "bg-amber-100 dark:bg-amber-500/10",
    marker: "bg-amber-600",
  },
};

// ================= FUTURE CAREER GOALS =================

// Proposed professional goals. Customize as needed.

const careerGoals = [
  {
    id: 1,
    title: "Software Engineering",
    description:
      "Build reliable, scalable and maintainable software applications while strengthening engineering fundamentals.",
    icon: Code2,
  },
  {
    id: 2,
    title: "Cloud & DevOps",
    description:
      "Develop deeper expertise in cloud architecture, infrastructure automation and modern deployment practices.",
    icon: Cloud,
  },
  {
    id: 3,
    title: "Artificial Intelligence",
    description:
      "Explore intelligent applications, LLM-powered systems, RAG and agentic AI workflows.",
    icon: BrainCircuit,
  },
  {
    id: 4,
    title: "Professional Growth",
    description:
      "Contribute to meaningful engineering projects, collaborate with experienced professionals and continuously learn.",
    icon: Rocket,
  },
];

// ================= REUSABLE TIMELINE CARD =================

const JourneyCard = ({ milestone, index }) => {
  const Icon = milestone.icon;

  const config =
    categoryConfig[milestone.category] ||
    categoryConfig.Projects;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.25),
      }}
      className="relative mb-10 pl-8 last:mb-0 sm:pl-12"
    >

      {/* Timeline Marker */}

      <div
        className={`absolute -left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full text-white shadow-md ${config.marker}`}
      >
        <Icon size={20} />
      </div>

      {/* Timeline Card */}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 md:p-8">

        {/* Category and Status */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <span
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${config.background} ${config.color}`}
          >
            {milestone.category}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
              milestone.status === "Ongoing"
                ? "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
            }`}
          >

            {milestone.status === "Ongoing" ? (
              <Clock size={13} />
            ) : (
              <CheckCircle2 size={13} />
            )}

            {milestone.status}

          </span>

        </div>

        {/* Milestone Title */}

        <h3 className="mt-5 text-xl font-bold md:text-2xl">
          {milestone.title}
        </h3>

        <p className="mt-2 font-medium text-indigo-600 dark:text-indigo-400">
          {milestone.subtitle}
        </p>

        {/* Date and Location */}

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">

          <span className="inline-flex items-center gap-2">

            <CalendarDays size={16} />

            {milestone.date}

          </span>

          {milestone.location && (

            <span className="inline-flex items-center gap-2">

              <MapPin size={16} />

              {milestone.location}

            </span>

          )}

        </div>

        {/* Description */}

        <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-400">
          {milestone.description}
        </p>

        {/* Highlights */}

        {milestone.highlights?.length > 0 && (

          <div className="mt-5 flex flex-wrap gap-2">

            {milestone.highlights.map((highlight) => (

              <span
                key={highlight}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {highlight}
              </span>

            ))}

          </div>

        )}

        {/* Details Link */}

        {milestone.link && (

          <Link
            to={milestone.link}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400"
          >

            Learn More

            <ArrowRight size={16} />

          </Link>

        )}

      </div>

    </motion.article>
  );
};

// ================= JOURNEY PAGE =================

const Journey = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const categories = [
    "All",
    "Education",
    "Experience",
    "Projects",
    "Certifications",
    "Achievements",
  ];

  const filteredMilestones = milestones
    .filter(
      (milestone) =>
        activeCategory === "All" ||
        milestone.category === activeCategory
    )
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.sortDate.localeCompare(a.sortDate)
        : a.sortDate.localeCompare(b.sortDate)
    );

  // Group milestones by year.

  const groupedMilestones = filteredMilestones.reduce(
    (groups, milestone) => {
      if (!groups[milestone.year]) {
        groups[milestone.year] = [];
      }

      groups[milestone.year].push(milestone);

      return groups;
    },
    {}
  );

  const years = Object.keys(groupedMilestones).sort(
    (a, b) =>
      sortOrder === "newest"
        ? Number(b) - Number(a)
        : Number(a) - Number(b)
  );

  const statistics = [
    {
      label: "Academic Milestones",
      value: milestones.filter(
        (item) => item.category === "Education"
      ).length,
      icon: GraduationCap,
    },
    {
      label: "Development Projects",
      value: milestones.filter(
        (item) => item.category === "Projects"
      ).length,
      icon: Code2,
    },
    {
      label: "Certifications & Training",
      value: milestones.filter(
        (item) => item.category === "Certifications"
      ).length,
      icon: Award,
    },
    {
      label: "DSA Problems Solved",
      value: "840+",
      icon: Trophy,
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
            Every Milestone Matters
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            My Journey
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            A chronological story of my education, professional
            growth, technical achievements and development journey.
          </p>

        </motion.div>

      </section>

      {/* ================= JOURNEY STATISTICS ================= */}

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

                <h2 className="text-3xl font-bold">
                  {item.value}
                </h2>

                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {item.label}
                </p>

              </div>

            );
          })}

        </div>

      </section>

      {/* ================= JOURNEY INTRODUCTION ================= */}

      <section className="mx-auto max-w-5xl px-6 py-10">

        <div className="flex flex-col items-start gap-5 rounded-2xl border border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-900 dark:bg-indigo-500/5 md:flex-row md:p-8">

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">

            <GitBranch size={28} />

          </div>

          <div>

            <h2 className="text-xl font-bold">
              From Learning to Building
            </h2>

            <p className="mt-3 leading-relaxed text-slate-600 dark:text-slate-400">
              My journey reflects continuous learning, curiosity
              and practical experimentation. From academic
              foundations to building software applications,
              every milestone contributes to my growth as
              an engineer.
            </p>

          </div>

        </div>

      </section>

      {/* ================= TIMELINE FILTERS ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-8">

        <div className="mb-12">

          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div>

              <h2 className="text-3xl font-bold">
                Journey Timeline
              </h2>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Explore the milestones that shaped my journey.
              </p>

            </div>

            {/* Sort Order */}

            <select
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value)
              }
              aria-label="Sort journey milestones"
              className="w-fit rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
            >

              <option value="newest">
                Newest First
              </option>

              <option value="oldest">
                Oldest First
              </option>

            </select>

          </div>

          {/* Category Filters */}

          <div className="flex flex-wrap gap-3">

            {categories.map((category) => {
              const Icon =
                category === "All"
                  ? GitBranch
                  : categoryConfig[category].icon;

              return (

                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    activeCategory === category
                      ? "bg-indigo-600 text-white"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >

                  <Icon size={17} />

                  {category}

                </button>

              );
            })}

          </div>

          <p
            aria-live="polite"
            className="mt-5 text-sm text-slate-500 dark:text-slate-400"
          >
            Showing {filteredMilestones.length} of{" "}
            {milestones.length} milestones
          </p>

        </div>

        {/* ================= TIMELINE CONTENT ================= */}

        {filteredMilestones.length > 0 ? (

          <div className="mx-auto max-w-5xl">

            {years.map((year) => (

              <div
                key={year}
                className="mb-14 last:mb-0"
              >

                {/* Year Heading */}

                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="mb-8 flex items-center gap-5"
                >

                  <span className="rounded-xl bg-indigo-600 px-5 py-3 text-xl font-bold text-white shadow-sm">

                    {year}

                  </span>

                  <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />

                  <span className="text-sm text-slate-500 dark:text-slate-400">

                    {groupedMilestones[year].length}{" "}
                    {groupedMilestones[year].length === 1
                      ? "Milestone"
                      : "Milestones"}

                  </span>

                </motion.div>

                {/* Year Timeline */}

                <div className="relative ml-5 border-l-2 border-indigo-200 dark:border-indigo-900">

                  {groupedMilestones[year].map(
                    (milestone, index) => (

                      <JourneyCard
                        key={milestone.id}
                        milestone={milestone}
                        index={index}
                      />

                    )
                  )}

                </div>

              </div>

            ))}

            {/* Timeline Continuation */}

            <div className="mt-14 flex flex-col items-center text-center">

              <div className="h-12 w-px bg-indigo-300 dark:bg-indigo-800" />

              <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-indigo-400 bg-indigo-50 dark:bg-indigo-500/10">

                <Rocket
                  size={28}
                  className="text-indigo-600 dark:text-indigo-400"
                />

              </div>

              <h3 className="mt-5 text-xl font-bold">
                More Milestones Ahead
              </h3>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                The journey continues with new opportunities,
                experiences, projects and achievements.
              </p>

            </div>

          </div>

        ) : (

          /* ================= EMPTY STATE ================= */

          <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-20 text-center dark:border-slate-700">

            {activeCategory === "Experience" ? (

              <Briefcase
                size={50}
                className="mx-auto mb-5 text-slate-400"
              />

            ) : (

              <GitBranch
                size={50}
                className="mx-auto mb-5 text-slate-400"
              />

            )}

            <h3 className="text-2xl font-bold">

              {activeCategory === "Experience"
                ? "Professional Journey Ahead"
                : "No Milestones Found"}

            </h3>

            <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-600 dark:text-slate-400">

              {activeCategory === "Experience"
                ? "Professional experience and career milestones will be added here as my career progresses."
                : "There are currently no milestones available in this category."}

            </p>

            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
            >
              View All Milestones
            </button>

          </div>

        )}

      </section>

      {/* ================= CAREER GOALS ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-12 text-center">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">

              <Target
                size={30}
                className="text-indigo-600 dark:text-indigo-400"
              />

            </div>

            <p className="font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Looking Forward
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Future Career Goals
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
              The areas I aim to explore and strengthen throughout
              my professional engineering journey.
            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {careerGoals.map((goal, index) => {
              const Icon = goal.icon;

              return (

                <motion.div
                  key={goal.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -5 }}
                  className="rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
                >

                  <div className="mb-5 inline-flex rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">

                    <Icon
                      size={28}
                      className="text-indigo-600 dark:text-indigo-400"
                    />

                  </div>

                  <h3 className="text-lg font-bold">
                    {goal.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {goal.description}
                  </p>

                </motion.div>

              );
            })}

          </div>

        </div>

      </section>

      {/* ================= RESUME SECTION ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="rounded-2xl bg-indigo-600 px-6 py-14 text-center text-white">

          <GraduationCap
            size={45}
            className="mx-auto mb-5"
          />

          <h2 className="text-3xl font-bold md:text-4xl">
            My Professional Profile
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-indigo-100">
            Download my resume for a concise overview of my
            education, technical skills, projects and achievements.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <a
              href="/Satya_Prakash_Singh_Resume.pdf"
              download="Satya_Prakash_Singh_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
            >

              <Download size={19} />

              Download Resume

            </a>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >

              Let's Connect

              <ArrowRight size={18} />

            </Link>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Journey;

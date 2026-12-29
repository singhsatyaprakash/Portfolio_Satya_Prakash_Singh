import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  GitFork,
  ExternalLink,
  CalendarDays,
  CheckCircle2,
  Clock,
  Cloud,
  HeartPulse,
  ShieldCheck,
  BrainCircuit,
  Code2,
  Layers,
  Target,
  Lightbulb,
  FolderCode,
  Workflow,
  TrendingUp,
  Image,
} from "lucide-react";

// ================= PROJECT DATA =================

// Later, we will move this data to data/projects.json
// GitHub links, live URLs and screenshots can be added later.

const projects = [
  {
    id: 1,
    slug: "yogsphere",
    title: "YogSphere",
    subtitle: "Digital Ecosystem for Yoga Education",
    duration: "May 2026 - Present",
    status: "Ongoing",
    category: "Full Stack & Cloud",
    icon: Cloud,

    github: "",
    live: "",
    image: "",
    screenshots: [],

    description:
      "YogSphere is a digital yoga education platform designed to manage online courses, structured learning content, video delivery and student certification.",

    problem:
      "Managing digital yoga education requires a centralized platform for organizing learning materials, delivering video content efficiently and issuing verifiable certificates.",

    solution:
      "YogSphere combines structured online learning with AWS-based video storage and content delivery, along with automated certificate generation and verification.",

    technologies: [
      "AWS S3",
      "AWS CloudFront",
      "Web Development",
      "Certificate Automation",
    ],

    features: [
      {
        title: "Online Course Management",
        description:
          "Organize yoga courses and structured educational content.",
      },
      {
        title: "Cloud-Based Video Storage",
        description: "Store educational video content using Amazon S3.",
      },
      {
        title: "Scalable Content Delivery",
        description: "Deliver video content through AWS CloudFront.",
      },
      {
        title: "Automated Certification",
        description: "Generate certificates for completed yoga programs.",
      },
      {
        title: "Certificate Verification",
        description: "Provide a mechanism for verifying issued certificates.",
      },
    ],

    architecture: [
      {
        title: "User Interface",
        description: "Provides access to courses and educational content.",
      },
      {
        title: "Application Layer",
        description: "Manages courses, learning workflows and certification.",
      },
      {
        title: "AWS S3",
        description: "Stores educational video content.",
      },
      {
        title: "AWS CloudFront",
        description: "Distributes video content to platform users.",
      },
    ],

    challenges: [
      "Managing large educational video files.",
      "Designing efficient video delivery workflows.",
      "Automating certificate generation and verification.",
    ],

    outcomes: [
      "Centralized digital yoga education platform.",
      "Cloud-based educational video delivery.",
      "Streamlined student certification process.",
    ],

    futureScope: [
      "AI-powered personalized course recommendations.",
      "Mobile application development.",
      "Live yoga classes and interactive sessions.",
      "Advanced student progress analytics.",
      "Multilingual educational content.",
    ],

    metrics: [
      {
        value: "AWS",
        label: "Cloud Infrastructure",
      },
      {
        value: "CDN",
        label: "Content Delivery",
      },
      {
        value: "Auto",
        label: "Certification",
      },
    ],
  },

  {
    id: 2,
    slug: "arogyam",
    title: "Arogyam",
    subtitle: "Digital Healthcare Platform",
    duration: "January 2026 - May 2026",
    status: "Completed",
    category: "Full Stack & Real-Time Applications",
    icon: HeartPulse,

    github: "",
    live: "",
    image: "",
    screenshots: [],

    description:
      "Arogyam is a full-stack MERN healthcare platform that connects doctors and patients through appointment booking, real-time messaging and video consultations.",

    problem:
      "Traditional healthcare interactions often require separate systems for appointment scheduling, communication and remote consultations.",

    solution:
      "Arogyam integrates appointment management, real-time messaging, video consultations and role-based authentication into a single healthcare platform.",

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

    features: [
      {
        title: "Appointment Booking",
        description: "Allows patients to schedule appointments with doctors.",
      },
      {
        title: "Real-Time Messaging",
        description:
          "Enables communication between doctors and patients using Socket.IO.",
      },
      {
        title: "Video Consultation",
        description:
          "Supports remote video consultations using WebRTC and PeerJS.",
      },
      {
        title: "JWT Authentication",
        description: "Provides token-based user authentication.",
      },
      {
        title: "Role-Based Access Control",
        description: "Manages access permissions for different user roles.",
      },
    ],

    architecture: [
      {
        title: "React.js Frontend",
        description: "Provides the doctor and patient interfaces.",
      },
      {
        title: "Node.js & Express.js",
        description: "Handles application logic and REST API requests.",
      },
      {
        title: "MongoDB",
        description: "Stores application and appointment data.",
      },
      {
        title: "Socket.IO",
        description: "Enables real-time messaging and communication events.",
      },
      {
        title: "WebRTC & PeerJS",
        description: "Supports peer-to-peer video consultations.",
      },
    ],

    challenges: [
      "Managing real-time communication between users.",
      "Integrating video consultation functionality.",
      "Implementing authentication and role-based authorization.",
      "Coordinating appointment management workflows.",
    ],

    outcomes: [
      "Integrated doctor and patient communication platform.",
      "Real-time messaging functionality.",
      "Remote video consultation support.",
      "Role-based application access.",
    ],

    futureScope: [
      "Electronic health record management.",
      "AI-assisted appointment recommendations.",
      "Prescription management.",
      "Appointment reminder notifications.",
      "Healthcare analytics dashboard.",
    ],

    metrics: [
      {
        value: "MERN",
        label: "Technology Stack",
      },
      {
        value: "Live",
        label: "Communication",
      },
      {
        value: "RBAC",
        label: "Access Control",
      },
    ],
  },

  {
    id: 3,
    slug: "smart-vote",
    title: "Smart Vote",
    subtitle: "Face Recognition Voting System",
    duration: "February 2025 - May 2025",
    status: "Completed",
    category: "Full Stack & Artificial Intelligence",
    icon: ShieldCheck,

    github: "",
    live: "",
    image: "",
    screenshots: [],

    description:
      "Smart Vote is an online voting prototype that uses real-time face recognition to authenticate voters and prevent duplicate voting.",

    problem:
      "Online voting systems require reliable identity verification and mechanisms to prevent unauthorized or duplicate voting.",

    solution:
      "Smart Vote integrates facial recognition with voter authentication and vote validation to verify identities and prevent repeated voting in a simulated election environment.",

    technologies: [
      "Tailwind CSS",
      "MongoDB Atlas",
      "OpenCV",
      "DNN Face Recognition",
      "REST APIs",
    ],

    features: [
      {
        title: "Face Recognition",
        description: "Uses facial recognition for voter identity verification.",
      },
      {
        title: "Voter Authentication",
        description: "Verifies registered voters before allowing them to vote.",
      },
      {
        title: "Duplicate Vote Prevention",
        description: "Restricts repeated voting by authenticated voters.",
      },
      {
        title: "Online Voting",
        description: "Provides a digital interface for simulated elections.",
      },
      {
        title: "Cloud Database",
        description: "Uses MongoDB Atlas for application data management.",
      },
    ],

    architecture: [
      {
        title: "User Interface",
        description: "Provides voter registration and voting interfaces.",
      },
      {
        title: "Face Recognition Layer",
        description: "Processes facial information for identity verification.",
      },
      {
        title: "REST API Layer",
        description: "Handles authentication and voting operations.",
      },
      {
        title: "MongoDB Atlas",
        description: "Stores voter and election-related data.",
      },
    ],

    challenges: [
      "Maintaining facial recognition accuracy.",
      "Handling variations in lighting and facial positioning.",
      "Preventing duplicate voting.",
      "Integrating biometric verification with voting workflows.",
    ],

    outcomes: [
      "Achieved over 95% authentication accuracy in project testing.",
      "Tested with more than 50 simulated users.",
      "Implemented duplicate voting prevention.",
      "Demonstrated biometric authentication in a voting prototype.",
    ],

    futureScope: [
      "Liveness detection and anti-spoofing mechanisms.",
      "Independent security and privacy audits.",
      "Improved biometric data protection.",
      "Multi-factor authentication.",
      "Larger and more diverse evaluation datasets.",
    ],

    metrics: [
      {
        value: "95%+",
        label: "Test Authentication Accuracy",
      },
      {
        value: "50+",
        label: "Simulated Users",
      },
      {
        value: "AI",
        label: "Identity Verification",
      },
    ],
  },

  {
    id: 4,
    slug: "resume-job-categorization",
    title: "AI-Powered Resume Job Categorization",
    subtitle: "Machine Learning Recruitment Solution",
    duration: "September 2024 - December 2024",
    status: "Completed",
    category: "Artificial Intelligence & Machine Learning",
    icon: BrainCircuit,

    github: "",
    live: "",
    image: "",
    screenshots: [],

    description:
      "A machine learning-based application that analyzes resume content and automatically classifies resumes into relevant job categories.",

    problem:
      "Manually reviewing and categorizing large numbers of resumes can be time-consuming and repetitive for recruitment teams.",

    solution:
      "The application uses text processing and machine learning classification techniques to analyze resume content and predict relevant job categories.",

    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "NLTK",
      "TF-IDF",
      "Streamlit",
    ],

    features: [
      {
        title: "Resume Analysis",
        description: "Processes resume content for automated classification.",
      },
      {
        title: "Text Preprocessing",
        description: "Prepares textual data for machine learning models.",
      },
      {
        title: "Feature Extraction",
        description:
          "Transforms resume text into numerical features using TF-IDF.",
      },
      {
        title: "Machine Learning Classification",
        description: "Predicts relevant job categories using trained models.",
      },
      {
        title: "Interactive Interface",
        description: "Provides a user interface for resume classification.",
      },
    ],

    architecture: [
      {
        title: "Resume Input",
        description: "Accepts resume content for analysis.",
      },
      {
        title: "Text Preprocessing",
        description: "Cleans and prepares textual information.",
      },
      {
        title: "TF-IDF Vectorization",
        description: "Converts text into numerical feature vectors.",
      },
      {
        title: "Machine Learning Model",
        description: "Predicts the corresponding job category.",
      },
      {
        title: "Prediction Output",
        description: "Displays the predicted resume category.",
      },
    ],

    challenges: [
      "Processing unstructured resume text.",
      "Selecting relevant textual features.",
      "Evaluating classification performance.",
      "Improving predictions across different job categories.",
    ],

    outcomes: [
      "Achieved 98% reported classification accuracy.",
      "Automated resume categorization.",
      "Demonstrated machine learning in recruitment workflows.",
    ],

    futureScope: [
      "LLM-based resume analysis.",
      "Semantic job matching.",
      "Multilingual resume processing.",
      "Job portal integration.",
      "Fairness evaluation and bias detection.",
    ],

    metrics: [
      {
        value: "98%",
        label: "Reported Accuracy",
      },
      {
        value: "ML",
        label: "Classification",
      },
      {
        value: "NLP",
        label: "Text Processing",
      },
    ],
  },
];

// ================= REUSABLE SECTION HEADING =================

const SectionHeading = ({ icon: Icon, title, description }) => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-indigo-100 p-3 dark:bg-indigo-500/10">
          <Icon size={24} className="text-indigo-600 dark:text-indigo-400" />
        </div>

        <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
      </div>

      {description && (
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
};

// ================= PROJECT DETAILS PAGE =================

const ProjectDetails = () => {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);

    const previousTitle = document.title;

    if (project) {
      document.title = `${project.title} | Satya Prakash Singh`;
    } else {
      document.title = "Project Not Found | Satya Prakash Singh";
    }

    return () => {
      document.title = previousTitle;
    };
  }, [slug, project]);

  // ================= PROJECT NOT FOUND =================

  if (!project) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-white px-6 text-slate-900 dark:bg-slate-950 dark:text-white">
        <div className="text-center">
          <FolderCode size={70} className="mx-auto mb-6 text-slate-400" />

          <h1 className="text-4xl font-bold">Project Not Found</h1>

          <p className="mt-4 text-slate-600 dark:text-slate-400">
            The project you are looking for does not exist.
          </p>

          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const ProjectIcon = project.icon;

  const relatedProjects = projects
    .filter((item) => item.id !== project.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* ================= BREADCRUMB ================= */}

      <div className="mx-auto max-w-7xl px-6 pt-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
        >
          <Link to="/" className="transition hover:text-indigo-500">
            Home
          </Link>

          <span>/</span>

          <Link to="/projects" className="transition hover:text-indigo-500">
            Projects
          </Link>

          <span>/</span>

          <span
            aria-current="page"
            className="font-medium text-indigo-600 dark:text-indigo-400"
          >
            {project.title}
          </span>
        </nav>
      </div>

      {/* ================= PROJECT HERO ================= */}

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-2">
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/projects"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400"
          >
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
              {project.category}
            </span>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                project.status === "Ongoing"
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
                  : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
              }`}
            >
              {project.status === "Ongoing" ? (
                <Clock size={14} />
              ) : (
                <CheckCircle2 size={14} />
              )}

              {project.status}
            </span>
          </div>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            {project.title}
          </h1>

          <h2 className="mt-4 text-xl font-medium text-indigo-600 dark:text-indigo-400">
            {project.subtitle}
          </h2>

          <div className="mt-5 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <CalendarDays size={18} />

            {project.duration}
          </div>

          <p className="mt-6 leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
              >
                <GitFork size={20} />
                Source Code
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-6 py-3 font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
            )}
          </div>
        </motion.div>

        {/* Project Cover Image */}

        <motion.div
          key={`${project.slug}-image`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-indigo-100 to-slate-100 dark:border-slate-800 dark:from-indigo-950 dark:to-slate-900"
        >
          {project.image ? (
            <img
              src={project.image}
              alt={`${project.title} application preview`}
              className="aspect-video w-full object-cover"
            />
          ) : (
            <div className="flex aspect-video flex-col items-center justify-center">
              <ProjectIcon
                size={100}
                strokeWidth={1.2}
                className="text-indigo-500 dark:text-indigo-400"
              />

              <h3 className="mt-5 text-2xl font-bold">{project.title}</h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Project Overview
              </p>
            </div>
          )}
        </motion.div>
      </section>

      {/* ================= PROJECT METRICS ================= */}

      <section className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-10 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <h3 className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                {metric.value}
              </h3>

              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PROJECT CONTENT ================= */}

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-3">
        {/* ================= MAIN CONTENT ================= */}

        <div className="space-y-14 lg:col-span-2">
          {/* Problem Statement */}

          <section id="problem">
            <SectionHeading icon={Target} title="Problem Statement" />

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                {project.problem}
              </p>
            </div>
          </section>

          {/* Proposed Solution */}

          <section id="solution">
            <SectionHeading icon={Lightbulb} title="Solution" />

            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-900 dark:bg-indigo-500/5">
              <p className="leading-relaxed text-slate-700 dark:text-slate-300">
                {project.solution}
              </p>
            </div>
          </section>

          {/* Key Features */}

          <section id="features">
            <SectionHeading
              icon={Layers}
              title="Key Features"
              description="The major functionalities implemented in this project."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {project.features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                  }}
                  className="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  <CheckCircle2
                    size={23}
                    className="mb-4 text-indigo-600 dark:text-indigo-400"
                  />

                  <h3 className="font-semibold">{feature.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Architecture */}

          <section id="architecture">
            <SectionHeading
              icon={Workflow}
              title="System Architecture"
              description="A high-level overview of the main application components."
            />

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900/50">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.architecture.map((layer, index) => (
                  <div
                    key={layer.title}
                    className="rounded-xl border border-indigo-200 bg-white p-5 dark:border-indigo-900 dark:bg-slate-900"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-sm font-semibold text-white">
                        {index + 1}
                      </span>

                      <h3 className="font-semibold">{layer.title}</h3>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {layer.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Screenshots */}

          <section id="screenshots">
            <SectionHeading icon={Image} title="Project Screenshots" />

            {project.screenshots.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {project.screenshots.map((screenshot, index) => (
                  <figure
                    key={`${screenshot.src}-${index}`}
                    className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800"
                  >
                    <img
                      src={screenshot.src}
                      alt={
                        screenshot.caption ||
                        `${project.title} screenshot ${index + 1}`
                      }
                      loading="lazy"
                      className="aspect-video w-full object-cover"
                    />

                    {screenshot.caption && (
                      <figcaption className="p-4 text-sm text-slate-600 dark:text-slate-400">
                        {screenshot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center dark:border-slate-700">
                <Image size={40} className="mx-auto mb-4 text-slate-400" />

                <p className="font-medium">Screenshots Coming Soon</p>

                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  Application screenshots will be added here.
                </p>
              </div>
            )}
          </section>

          {/* Technical Challenges */}

          <section id="challenges">
            <SectionHeading icon={Code2} title="Technical Challenges" />

            <div className="space-y-3">
              {project.challenges.map((challenge, index) => (
                <div
                  key={challenge}
                  className="flex items-start gap-4 rounded-xl border border-slate-200 p-5 dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-100 font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                    {index + 1}
                  </span>

                  <p className="leading-relaxed text-slate-600 dark:text-slate-400">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Project Outcomes */}

          <section id="outcomes">
            <SectionHeading icon={TrendingUp} title="Results & Outcomes" />

            <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800 dark:bg-slate-900">
              <ul className="space-y-4">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />

                    <span className="leading-relaxed text-slate-600 dark:text-slate-400">
                      {outcome}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Future Scope */}

          <section id="future-scope">
            <SectionHeading
              icon={Lightbulb}
              title="Future Scope"
              description="Potential enhancements and planned areas for further development."
            />

            <div className="space-y-3">
              {project.futureScope.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800 dark:bg-slate-900"
                >
                  <ArrowRight
                    size={18}
                    className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                  />

                  <span className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* ================= SIDEBAR ================= */}

        <aside>
          <div className="space-y-6 lg:sticky lg:top-24">
            {/* Project Information */}

            <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-xl font-bold">Project Information</h2>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Category
                  </p>

                  <p className="mt-2 text-sm font-medium">{project.category}</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Duration
                  </p>

                  <p className="mt-2 text-sm font-medium">{project.duration}</p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Status
                  </p>

                  <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {project.status}
                  </p>
                </div>
              </div>
            </div>

            {/* Technology Stack */}

            <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <Code2
                  size={23}
                  className="text-indigo-600 dark:text-indigo-400"
                />

                <h2 className="text-xl font-bold">Technology Stack</h2>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* Table of Contents */}

            <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-xl font-bold">On This Page</h2>

              <nav aria-label="Project sections" className="mt-5 space-y-1">
                {[
                  ["problem", "Problem Statement"],
                  ["solution", "Solution"],
                  ["features", "Key Features"],
                  ["architecture", "System Architecture"],
                  ["screenshots", "Screenshots"],
                  ["challenges", "Technical Challenges"],
                  ["outcomes", "Results & Outcomes"],
                  ["future-scope", "Future Scope"],
                ].map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      document.getElementById(id)?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                    className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-600 transition hover:bg-indigo-50 hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-400"
                  >
                    {label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Project Links */}

            {(project.github || project.live) && (
              <div className="rounded-xl border border-slate-200 p-6 dark:border-slate-800 dark:bg-slate-900">
                <h2 className="mb-5 text-xl font-bold">Project Links</h2>

                <div className="space-y-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
                    >
                      <GitFork size={18} />
                      GitHub Repository
                    </a>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-3 text-sm font-medium transition hover:border-indigo-500 hover:text-indigo-500 dark:border-slate-700"
                    >
                      <ExternalLink size={18} />
                      Live Application
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* ================= RELATED PROJECTS ================= */}

      <section className="border-t border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold">Explore More Projects</h2>

            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Discover other applications from my development portfolio.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {relatedProjects.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.id}
                  to={`/projects/${item.slug}`}
                  className="group rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  <Icon
                    size={35}
                    className="mb-5 text-indigo-600 dark:text-indigo-400"
                  />

                  <h3 className="text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.subtitle}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    View Project
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              );
            })}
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
    </div>
  );
};

export default ProjectDetails;

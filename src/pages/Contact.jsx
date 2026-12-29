import { useState } from "react";
import { motion } from "framer-motion";

import {
  Mail,
  MapPin,
  GitFork,
  BriefcaseBusiness,
  Code2,
  Send,
  Download,
  ArrowUpRight,
  Copy,
  Check,
  MessageSquare,
  Briefcase,
  Users,
  Lightbulb,
  UserRound,
  AlertCircle,
} from "lucide-react";

// ================= CONTACT INFORMATION =================

const contactInfo = {
  name: "Satya Prakash Singh",
  email: "singhsatyaprakash70675@gmail.com",
  location: "Deoria, Uttar Pradesh, India",
  profileImage: "/images/Satya_Prakash_Singh_Profile.jpg",
  resume: "/Satya_Prakash_Singh_Resume.pdf",
};

// ================= SOCIAL LINKS =================

// Add your actual social profile URLs.

const socialLinks = [
  {
    id: 1,
    name: "GitHub",
    description: "Explore my repositories and development projects.",
    icon: GitFork,
    url: "",
  },
  {
    id: 2,
    name: "LinkedIn",
    description: "Connect with me professionally.",
    icon: BriefcaseBusiness,
    url: "",
  },
  {
    id: 3,
    name: "LeetCode",
    description: "Explore my coding and problem-solving journey.",
    icon: Code2,
    url: "",
  },
  {
    id: 4,
    name: "Email",
    description: "Reach out directly through email.",
    icon: Mail,
    url: `mailto:${contactInfo.email}`,
  },
];

// ================= CONTACT PURPOSES =================

const contactPurposes = [
  {
    id: 1,
    title: "Career Opportunities",
    description: "Full-time roles, internships and professional opportunities.",
    icon: Briefcase,
  },
  {
    id: 2,
    title: "Project Collaboration",
    description: "Collaborating on software projects and innovative solutions.",
    icon: Users,
  },
  {
    id: 3,
    title: "Technical Discussions",
    description: "Discussing software engineering, cloud, DevOps and AI.",
    icon: MessageSquare,
  },
  {
    id: 4,
    title: "Ideas & Suggestions",
    description:
      "Sharing feedback, innovative ideas and learning opportunities.",
    icon: Lightbulb,
  },
];

// ================= FORM CONFIGURATION =================

const initialFormData = {
  name: "",
  email: "",
  subject: "",
  purpose: "",
  message: "",
};

const purposes = [
  "Career Opportunity",
  "Internship Opportunity",
  "Project Collaboration",
  "Technical Discussion",
  "Blog Topic Suggestion",
  "Portfolio Feedback",
  "Other",
];

const inputClassName =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white";

const errorClassName =
  "border-red-500 focus:border-red-500 focus:ring-red-500/20";

// ================= CONTACT PAGE =================

const Contact = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");

  // ================= HANDLE INPUT CHANGE =================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmissionStatus("");
  };

  // ================= FORM VALIDATION =================

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.purpose) {
      newErrors.purpose = "Please select a contact purpose.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ================= HANDLE FORM SUBMISSION =================

  // Currently uses mailto because the backend is not connected.
  // Later, replace this function with an API request to Express.js.

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const emailSubject = encodeURIComponent(
      `[Portfolio] ${formData.subject.trim()}`,
    );

    const emailBody = encodeURIComponent(
      `Hello Satya,\n\n` +
        `${formData.message.trim()}\n\n` +
        `--------------------------------\n` +
        `Name: ${formData.name.trim()}\n` +
        `Email: ${formData.email.trim()}\n` +
        `Purpose: ${formData.purpose}\n` +
        `--------------------------------\n` +
        `Sent via your portfolio contact form.`,
    );

    window.location.href =
      `mailto:${contactInfo.email}` +
      `?subject=${emailSubject}&body=${emailBody}`;

    setSubmissionStatus("email-opened");
  };

  // ================= COPY EMAIL ADDRESS =================

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);

      setCopied(true);
      setCopyError(false);

      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setCopyError(true);
    }
  };

  // ================= RESET CONTACT FORM =================

  const resetForm = () => {
    setFormData(initialFormData);
    setErrors({});
    setSubmissionStatus("");
  };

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
            Let's Build Something Together
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">Get In Touch</h1>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            Have a project idea, career opportunity, technical question or
            simply want to connect? I would be happy to hear from you.
          </p>
        </motion.div>
      </section>

      {/* ================= CONTACT MAIN SECTION ================= */}

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-5">
        {/* ================= CONTACT INFORMATION ================= */}

        <motion.aside
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 lg:col-span-2"
        >
          {/* Profile Card */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-4">
              <img
                src={contactInfo.profileImage}
                alt={contactInfo.name}
                className="h-20 w-20 shrink-0 rounded-full border-2 border-indigo-500 object-cover"
              />

              <div>
                <h2 className="text-xl font-bold">{contactInfo.name}</h2>

                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Software Developer
                </p>

                <p className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  Cloud & AI Enthusiast
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Passionate about building meaningful software solutions, exploring
              modern technologies and collaborating on engineering challenges.
            </p>
          </div>

          {/* Email Card */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                <Mail
                  size={24}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">Email Address</h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Send me a direct email.
                </p>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="mt-3 block break-all text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {contactInfo.email}
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700"
                >
                  {copied ? (
                    <Check size={15} className="text-emerald-500" />
                  ) : (
                    <Copy size={15} />
                  )}

                  {copied ? "Copied!" : "Copy Email"}
                </button>

                {copyError && (
                  <p role="alert" className="mt-2 text-xs text-red-500">
                    Unable to copy. Please copy the email manually.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Location Card */}

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                <MapPin
                  size={24}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              </div>

              <div>
                <h3 className="font-semibold">Location</h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {contactInfo.location}
                </p>

                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Indian Standard Time (IST)
                </p>
              </div>
            </div>
          </div>

          {/* Resume Card */}

          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 dark:border-indigo-900 dark:bg-indigo-500/5">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-indigo-600 p-3 text-white">
                <Download size={24} />
              </div>

              <div>
                <h3 className="font-semibold">Download My Resume</h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Explore my education, technical skills, projects and
                  achievements.
                </p>

                <a
                  href={contactInfo.resume}
                  download="Satya_Prakash_Singh_Resume.pdf"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* ================= CONTACT FORM ================= */}

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-3"
        >
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 md:p-10">
            {/* Form Heading */}

            <div className="mb-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                  <MessageSquare
                    size={25}
                    className="text-indigo-600 dark:text-indigo-400"
                  />
                </div>

                <h2 className="text-2xl font-bold md:text-3xl">
                  Send Me a Message
                </h2>
              </div>

              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                Fill out the form below to prepare a message. Your email
                application will open when you continue.
              </p>
            </div>

            {/* Contact Form */}

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Name and Email */}

              <div className="grid gap-6 md:grid-cols-2">
                {/* Full Name */}

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Full Name
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    maxLength={100}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={`${inputClassName} ${
                      errors.name ? errorClassName : ""
                    }`}
                  />

                  {errors.name && (
                    <p id="name-error" className="mt-2 text-xs text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Address */}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email Address
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    maxLength={254}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`${inputClassName} ${
                      errors.email ? errorClassName : ""
                    }`}
                  />

                  {errors.email && (
                    <p id="email-error" className="mt-2 text-xs text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Contact Purpose */}

              <div>
                <label
                  htmlFor="purpose"
                  className="mb-2 block text-sm font-semibold"
                >
                  Contact Purpose
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <select
                  id="purpose"
                  name="purpose"
                  value={formData.purpose}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors.purpose)}
                  aria-describedby={
                    errors.purpose ? "purpose-error" : undefined
                  }
                  className={`${inputClassName} ${
                    errors.purpose ? errorClassName : ""
                  }`}
                >
                  <option value="">Select a purpose</option>

                  {purposes.map((purpose) => (
                    <option key={purpose} value={purpose}>
                      {purpose}
                    </option>
                  ))}
                </select>

                {errors.purpose && (
                  <p id="purpose-error" className="mt-2 text-xs text-red-500">
                    {errors.purpose}
                  </p>
                )}
              </div>

              {/* Subject */}

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold"
                >
                  Subject
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                  maxLength={150}
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className={`${inputClassName} ${
                    errors.subject ? errorClassName : ""
                  }`}
                />

                {errors.subject && (
                  <p id="subject-error" className="mt-2 text-xs text-red-500">
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Message
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={7}
                  maxLength={2000}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? "message-error message-count"
                      : "message-count"
                  }
                  className={`${inputClassName} resize-y ${
                    errors.message ? errorClassName : ""
                  }`}
                />

                <div className="mt-2 flex items-center justify-between gap-3">
                  <div>
                    {errors.message && (
                      <p id="message-error" className="text-xs text-red-500">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <span
                    id="message-count"
                    className="text-xs text-slate-500 dark:text-slate-400"
                  >
                    {formData.message.length}/2000
                  </span>
                </div>
              </div>

              {/* Form Submission Feedback */}

              {submissionStatus === "email-opened" && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-4 dark:border-indigo-900 dark:bg-indigo-500/10"
                >
                  <AlertCircle
                    size={22}
                    className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                  />

                  <div>
                    <h4 className="font-semibold text-indigo-700 dark:text-indigo-400">
                      Your Message Is Prepared
                    </h4>

                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      Your email application should open with the prepared
                      message. Please send it from there. If it does not open,
                      contact me directly using the email address provided.
                    </p>
                  </div>
                </div>
              )}

              {/* Form Actions */}

              <div className="flex flex-wrap gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-7 py-3.5 font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  <Send size={19} />
                  Continue to Email
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-300 px-6 py-3.5 font-medium transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700"
                >
                  Reset Form
                </button>
              </div>

              <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                This form prepares an email using your device's email
                application. Your message is not automatically sent or stored by
                this website.
              </p>
            </form>
          </div>
        </motion.div>
      </section>

      {/* ================= CONTACT PURPOSES ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Opportunities & Collaboration
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Reasons to Connect
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
              I welcome conversations about technology, professional
              opportunities and meaningful collaborations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactPurposes.map((purpose, index) => {
              const Icon = purpose.icon;

              return (
                <motion.div
                  key={purpose.id}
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

                  <h3 className="text-lg font-bold">{purpose.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {purpose.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SOCIAL MEDIA LINKS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">
            <UserRound
              size={30}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>

          <h2 className="text-3xl font-bold md:text-4xl">Connect With Me</h2>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            Find me on professional and development platforms.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((social) => {
            const Icon = social.icon;

            const cardContent = (
              <>
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                    <Icon
                      size={28}
                      className="text-indigo-600 dark:text-indigo-400"
                    />
                  </div>

                  {social.url && (
                    <ArrowUpRight
                      size={21}
                      className="text-slate-400 transition group-hover:text-indigo-600 dark:group-hover:text-indigo-400"
                    />
                  )}
                </div>

                <h3 className="mt-5 text-lg font-bold">{social.name}</h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {social.description}
                </p>

                {!social.url && (
                  <p className="mt-4 text-xs font-medium text-slate-400">
                    Profile link coming soon
                  </p>
                )}
              </>
            );

            const cardClassName =
              "group rounded-xl border border-slate-200 bg-white p-6 transition dark:border-slate-800 dark:bg-slate-900";

            return social.url ? (
              <motion.a
                key={social.id}
                href={social.url}
                target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className={`${cardClassName} hover:border-indigo-500`}
              >
                {cardContent}
              </motion.a>
            ) : (
              <div key={social.id} className={cardClassName}>
                {cardContent}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= FINAL CONTACT CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-2xl bg-indigo-600 px-6 py-14 text-center text-white">
          <MessageSquare size={42} className="mx-auto mb-5" />

          <h2 className="text-3xl font-bold md:text-4xl">
            Let's Start a Conversation
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-indigo-100">
            Great ideas often begin with a simple conversation. Whether it is
            about technology, opportunities or collaboration, feel free to reach
            out.
          </p>

          <a
            href={`mailto:${contactInfo.email}`}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            <Mail size={19} />
            Email Me Directly
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;

import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Code2,
  GitFork,
  BriefcaseBusiness,
  Mail,
  MapPin,
  ArrowUp,
  ArrowUpRight,
  Download,
  Heart,
  ChevronRight,
} from "lucide-react";

// ================= FOOTER CONFIGURATION =================

const profile = {
  name: "Satya Prakash Singh",
  role: "Software Developer",
  email: "singhsatyaprakash70675@gmail.com",
  location: "Deoria, Uttar Pradesh, India",
  resume: "/Satya_Prakash_Singh_Resume.pdf",
};

// ================= QUICK LINKS =================

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Me", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
];

const exploreLinks = [
  { name: "My Journey", path: "/journey" },
  { name: "Achievements", path: "/achievements" },
  { name: "Blogs & Articles", path: "/blogs" },
  { name: "Contact Me", path: "/contact" },
];

// ================= SOCIAL LINKS =================

// Replace empty URLs with your actual profile links.
// Empty social links will remain hidden.

const socialLinks = [
  {
    name: "GitHub",
    icon: GitFork,
    url: "",
  },
  {
    name: "LinkedIn",
    icon: BriefcaseBusiness,
    url: "",
  },
  {
    name: "LeetCode",
    icon: Code2,
    url: "",
  },
  {
    name: "Email",
    icon: Mail,
    url: `mailto:${profile.email}`,
  },
];

// ================= FOOTER LINKS COMPONENT =================

const FooterLinks = ({ title, links }) => {
  return (
    <div>
      <h3 className="mb-6 text-base font-bold text-slate-900 dark:text-white">
        {title}
      </h3>

      <ul className="space-y-3">
        {links.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className="group inline-flex items-center gap-2 text-sm text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
            >
              <ChevronRight
                size={15}
                className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-indigo-500"
              />

              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

// ================= FOOTER COMPONENT =================

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // ================= SCROLL TO TOP =================

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
      {/* ================= MAIN FOOTER ================= */}

      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* ================= BRAND SECTION ================= */}

          <div className="lg:col-span-4">
            <Link to="/" className="group inline-flex items-center gap-3">
              <motion.div
                whileHover={{
                  rotate: -8,
                  scale: 1.05,
                }}
                className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
              >
                <Code2 size={28} strokeWidth={2} />
              </motion.div>

              <div>
                <h2 className="text-xl font-bold tracking-tight">
                  Satya
                  <span className="text-indigo-600 dark:text-indigo-400">
                    .
                  </span>
                </h2>

                <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Software Developer
                </p>
              </div>
            </Link>

            {/* Introduction */}

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              I'm Satya Prakash Singh, a passionate software developer exploring
              full-stack development, cloud computing, DevOps and artificial
              intelligence to build meaningful and scalable digital solutions.
            </p>

            {/* Location */}

            <div className="mt-5 flex items-start gap-2">
              <MapPin
                size={18}
                className="mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400"
              />

              <span className="text-sm text-slate-600 dark:text-slate-400">
                {profile.location}
              </span>
            </div>

            {/* Social Media Links */}

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks
                .filter((social) => social.url)
                .map((social) => {
                  const Icon = social.icon;

                  const isEmail = social.url.startsWith("mailto:");

                  return (
                    <motion.a
                      key={social.name}
                      href={social.url}
                      target={isEmail ? undefined : "_blank"}
                      rel={isEmail ? undefined : "noopener noreferrer"}
                      title={social.name}
                      aria-label={social.name}
                      whileHover={{
                        y: -4,
                        scale: 1.05,
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-indigo-500 hover:bg-indigo-600 hover:text-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-indigo-500 dark:hover:bg-indigo-600 dark:hover:text-white"
                    >
                      <Icon size={19} />
                    </motion.a>
                  );
                })}
            </div>
          </div>

          {/* ================= QUICK LINKS ================= */}

          <div className="lg:col-span-2">
            <FooterLinks title="Quick Links" links={quickLinks} />
          </div>

          {/* ================= EXPLORE LINKS ================= */}

          <div className="lg:col-span-2">
            <FooterLinks title="Explore" links={exploreLinks} />
          </div>

          {/* ================= CONTACT SECTION ================= */}

          <div className="lg:col-span-4">
            <h3 className="mb-6 text-base font-bold">Let's Connect</h3>

            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Have a project idea, professional opportunity or something
              interesting to discuss? Feel free to get in touch.
            </p>

            {/* Email Address */}

            <a
              href={`mailto:${profile.email}`}
              className="group mt-5 flex items-start gap-3"
            >
              <div className="shrink-0 rounded-lg bg-indigo-100 p-2.5 dark:bg-indigo-500/10">
                <Mail
                  size={20}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Email Me
                </p>

                <p className="mt-1 break-all text-sm font-medium text-slate-700 transition-colors group-hover:text-indigo-600 dark:text-slate-300 dark:group-hover:text-indigo-400">
                  {profile.email}
                </p>
              </div>
            </a>

            {/* Contact Actions */}

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Contact Me
                <ArrowUpRight size={17} />
              </Link>

              <a
                href={profile.resume}
                download="Satya_Prakash_Singh_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-indigo-400"
              >
                <Download size={17} />
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= TECHNOLOGY STRIP ================= */}

      <div className="border-y border-slate-200 bg-white/50 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-5 md:flex-row">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            Designed and developed using modern web technologies.
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {["React", "Vite", "Tailwind CSS", "Framer Motion"].map(
              (technology) => (
                <span
                  key={technology}
                  className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
                >
                  {technology}
                </span>
              ),
            )}
          </div>
        </div>
      </div>

      {/* ================= BOTTOM FOOTER ================= */}

      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
          {/* Copyright */}

          <p className="text-center text-sm text-slate-500 dark:text-slate-400">
            © {currentYear}{" "}
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {profile.name}.
            </span>{" "}
            All rights reserved.
          </p>

          {/* Developer Credit */}

          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <span>Built with</span>

            <Heart size={15} fill="currentColor" className="text-red-500" />

            <span>and</span>

            <Code2 size={17} className="text-indigo-600 dark:text-indigo-400" />

            <span>by Satya</span>
          </div>

          {/* Back To Top Button */}

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:border-indigo-500 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-indigo-400"
          >
            Back to Top
            <ArrowUp
              size={16}
              className="transition-transform group-hover:-translate-y-0.5"
            />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

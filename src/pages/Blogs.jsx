import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  BookOpen,
  Search,
  CalendarDays,
  Clock,
  ArrowRight,
  Code2,
  Cloud,
  BrainCircuit,
  Container,
  Database,
  Layers,
  PenLine,
  ExternalLink,
  X,
  Bookmark,
  FileText,
  Mail,
} from "lucide-react";

// ================= BLOG DATA =================

// Add published articles to this array.
// Later, this data will be moved to data/blogs.json.
//
// Example blog structure:
//
// {
//   id: 1,
//   slug: "understanding-dynamic-programming",
//   title: "Understanding Dynamic Programming",
//   description: "An introduction to dynamic programming.",
//   category: "DSA",
//   date: "2026-12-29",
//   readTime: "8 min read",
//   author: "Satya Prakash Singh",
//   image: "",
//   featured: true,
//   tags: ["C++", "Algorithms", "DP"],
//   externalUrl: "",
//   content: [
//     {
//       heading: "Introduction",
//       paragraph: "Write your article content here.",
//     },
//   ],
// },

const blogs = [];

// ================= BLOG CATEGORIES =================

const blogCategories = [
  {
    name: "DSA",
    title: "Data Structures & Algorithms",
    description:
      "Problem-solving techniques, algorithms and competitive programming.",
    icon: Code2,
  },
  {
    name: "Web Development",
    title: "Web Development",
    description: "Frontend, backend and full-stack application development.",
    icon: Layers,
  },
  {
    name: "Cloud Computing",
    title: "Cloud Computing",
    description: "AWS services, cloud architecture and infrastructure.",
    icon: Cloud,
  },
  {
    name: "DevOps",
    title: "DevOps & Automation",
    description: "Docker, CI/CD pipelines and infrastructure automation.",
    icon: Container,
  },
  {
    name: "AI & ML",
    title: "Artificial Intelligence",
    description: "Machine learning, LLMs, RAG and agentic AI applications.",
    icon: BrainCircuit,
  },
  {
    name: "Database",
    title: "Database Management",
    description: "SQL, NoSQL, database design and optimization.",
    icon: Database,
  },
  {
    name: "System Design",
    title: "System Design",
    description:
      "Scalable architectures, distributed systems and design principles.",
    icon: Layers,
  },
  {
    name: "Career",
    title: "Career & Experiences",
    description:
      "Engineering experiences, learning journeys and professional growth.",
    icon: PenLine,
  },
];

// ================= PLANNED BLOG TOPICS =================

// Suggested topics, not published articles.
// Customize these topics whenever required.

const plannedTopics = [
  {
    id: 1,
    title: "Understanding Dynamic Programming",
    category: "DSA",
    description:
      "Exploring memoization, tabulation and common dynamic programming patterns.",
  },
  {
    id: 2,
    title: "Building Scalable Applications with AWS S3 and CloudFront",
    category: "Cloud Computing",
    description:
      "Understanding cloud storage, content delivery networks and efficient media delivery.",
  },
  {
    id: 3,
    title: "Introduction to Docker and Containerization",
    category: "DevOps",
    description:
      "Exploring containers, Docker images and consistent development environments.",
  },
  {
    id: 4,
    title: "Understanding RAG and Agentic AI",
    category: "AI & ML",
    description:
      "Exploring retrieval-augmented generation, intelligent agents and modern AI workflows.",
  },
  {
    id: 5,
    title: "Building Real-Time Applications with Socket.IO",
    category: "Web Development",
    description:
      "Understanding WebSockets, real-time messaging and event-driven communication.",
  },
  {
    id: 6,
    title: "SQL vs NoSQL: Choosing the Right Database",
    category: "Database",
    description:
      "Exploring database architectures, trade-offs and practical use cases.",
  },
];

// ================= HELPER FUNCTIONS =================

const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const categoryIconMap = {
  DSA: Code2,
  "Web Development": Layers,
  "Cloud Computing": Cloud,
  DevOps: Container,
  "AI & ML": BrainCircuit,
  Database: Database,
  "System Design": Layers,
  Career: PenLine,
};

// ================= BLOG CARD =================

const BlogCard = ({ blog, onRead, onBookmark, isBookmarked }) => {
  const Icon = categoryIconMap[blog.category] || BookOpen;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
    >
      {/* Blog Cover Image */}

      <div className="relative flex h-52 items-center justify-center overflow-hidden bg-linear-to-br from-indigo-100 to-slate-100 dark:from-indigo-950 dark:to-slate-800">
        {blog.image ? (
          <img
            src={blog.image}
            alt={blog.title}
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

        {/* Category */}

        <span className="absolute left-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
          {blog.category}
        </span>

        {/* Bookmark Button */}

        <button
          type="button"
          onClick={() => onBookmark(blog.id)}
          aria-label={isBookmarked ? "Remove bookmark" : "Bookmark article"}
          aria-pressed={isBookmarked}
          className="absolute right-4 top-4 rounded-lg bg-white p-2.5 shadow-sm transition hover:bg-indigo-50 dark:bg-slate-900"
        >
          <Bookmark
            size={19}
            className={
              isBookmarked
                ? "fill-indigo-600 text-indigo-600 dark:fill-indigo-400 dark:text-indigo-400"
                : "text-slate-600 dark:text-slate-300"
            }
          />
        </button>
      </div>

      {/* Blog Content */}

      <div className="flex flex-1 flex-col p-6">
        {/* Blog Metadata */}

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          {blog.date && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={15} />

              {formatDate(blog.date)}
            </span>
          )}

          {blog.readTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} />

              {blog.readTime}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-bold leading-snug">{blog.title}</h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {blog.description}
        </p>

        {/* Blog Tags */}

        {blog.tags?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Author and Read Button */}

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <img
                src="/images/Satya_Prakash_Singh_Profile.jpg"
                alt="Satya Prakash Singh"
                loading="lazy"
                className="h-8 w-8 rounded-full object-cover"
              />

              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {blog.author || "Satya Prakash Singh"}
              </span>
            </div>

            {blog.externalUrl ? (
              <a
                href={blog.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
              >
                Read Article
                <ExternalLink size={16} />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onRead(blog)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700 dark:text-indigo-400"
              >
                Read Article
                <ArrowRight size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

// ================= BLOG READER MODAL =================

const BlogReader = ({ blog, onClose }) => {
  useEffect(() => {
    if (!blog) return;

    const previousOverflow = document.body.style.overflow;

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
    };
  }, [blog, onClose]);

  if (!blog) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <motion.article
        role="dialog"
        aria-modal="true"
        aria-label={blog.title}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-slate-900"
      >
        {/* Modal Header */}

        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <BookOpen
              size={21}
              className="text-indigo-600 dark:text-indigo-400"
            />

            <span className="font-semibold">Article Reader</span>
          </div>

          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close article"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={24} />
          </button>
        </div>

        {/* Article Cover */}

        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="aspect-video w-full object-cover"
          />
        )}

        {/* Article Body */}

        <div className="px-6 py-8 md:px-12 md:py-10">
          <span className="rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-semibold text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
            {blog.category}
          </span>

          <h1 className="mt-5 text-3xl font-bold leading-tight md:text-4xl">
            {blog.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {blog.description}
          </p>

          {/* Author Information */}

          <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
            <img
              src="/images/Satya_Prakash_Singh_Profile.jpg"
              alt="Satya Prakash Singh"
              className="h-12 w-12 rounded-full object-cover"
            />

            <div>
              <p className="font-semibold">
                {blog.author || "Satya Prakash Singh"}
              </p>

              <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                <span>{formatDate(blog.date)}</span>

                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>

          {/* Article Sections */}

          <div className="mt-8 space-y-8">
            {blog.content?.length > 0 ? (
              blog.content.map((section, index) => (
                <section key={index}>
                  {section.heading && (
                    <h2 className="mb-4 text-2xl font-bold">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraph && (
                    <p className="whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-300">
                      {section.paragraph}
                    </p>
                  )}

                  {section.points?.length > 0 && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600 dark:text-slate-300">
                      {section.points.map((point, pointIndex) => (
                        <li key={pointIndex}>{point}</li>
                      ))}
                    </ul>
                  )}

                  {section.code && (
                    <pre className="mt-5 overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm leading-relaxed text-slate-100">
                      <code>{section.code}</code>
                    </pre>
                  )}

                  {section.image && (
                    <img
                      src={section.image}
                      alt={section.imageAlt || section.heading || blog.title}
                      loading="lazy"
                      className="mt-5 w-full rounded-xl"
                    />
                  )}
                </section>
              ))
            ) : (
              <p className="text-slate-500 dark:text-slate-400">
                Article content is currently unavailable.
              </p>
            )}
          </div>

          {/* Article Tags */}

          {blog.tags?.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-slate-200 pt-6 dark:border-slate-800">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-indigo-50 px-3 py-2 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </motion.article>
    </motion.div>
  );
};

// ================= BLOGS PAGE =================

const Blogs = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [showBookmarked, setShowBookmarked] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);

  // Load bookmarks from localStorage.

  const [bookmarkedBlogs, setBookmarkedBlogs] = useState(() => {
    try {
      const savedBookmarks = JSON.parse(
        localStorage.getItem("portfolio-blog-bookmarks") || "[]",
      );

      return Array.isArray(savedBookmarks) ? savedBookmarks : [];
    } catch {
      return [];
    }
  });

  // Persist bookmarks across browser sessions.

  useEffect(() => {
    try {
      localStorage.setItem(
        "portfolio-blog-bookmarks",
        JSON.stringify(bookmarkedBlogs),
      );
    } catch {
      // Bookmark persistence may be unavailable.
    }
  }, [bookmarkedBlogs]);

  const toggleBookmark = (blogId) => {
    setBookmarkedBlogs((previous) =>
      previous.includes(blogId)
        ? previous.filter((id) => id !== blogId)
        : [...previous, blogId],
    );
  };

  const categories = [
    "All",
    ...blogCategories.map((category) => category.name),
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBlogs = blogs
    .filter((blog) => {
      const matchesCategory =
        activeCategory === "All" || blog.category === activeCategory;

      const matchesSearch = [
        blog.title,
        blog.description,
        blog.category,
        ...(blog.tags || []),
      ].some((value) => value.toLowerCase().includes(normalizedQuery));

      const matchesBookmark =
        !showBookmarked || bookmarkedBlogs.includes(blog.id);

      return matchesCategory && matchesSearch && matchesBookmark;
    })
    .sort((a, b) =>
      sortOrder === "newest"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date),
    );

  const featuredBlogs = blogs
    .filter((blog) => blog.featured)
    .sort((a, b) => b.date.localeCompare(a.date));

  const filteredPlannedTopics = plannedTopics.filter(
    (topic) => activeCategory === "All" || topic.category === activeCategory,
  );

  const totalBookmarks = blogs.filter((blog) =>
    bookmarkedBlogs.includes(blog.id),
  ).length;

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setShowBookmarked(false);
    setSortOrder("newest");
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
            Learn, Build & Share
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            Blogs & Articles
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            A space where I share technical knowledge, programming concepts,
            development experiences and insights from my engineering journey.
          </p>
        </motion.div>
      </section>

      {/* ================= BLOG STATISTICS ================= */}

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              value: blogs.length,
              label: "Published Articles",
              icon: FileText,
            },
            {
              value: blogCategories.length,
              label: "Technical Categories",
              icon: Layers,
            },
            {
              value: plannedTopics.length,
              label: "Planned Topics",
              icon: PenLine,
            },
            {
              value: totalBookmarks,
              label: "Saved Articles",
              icon: Bookmark,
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

      {/* ================= FEATURED ARTICLES ================= */}

      {featuredBlogs.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-10">
          <div className="mb-8">
            <p className="font-semibold text-indigo-600 dark:text-indigo-400">
              RECOMMENDED READING
            </p>

            <h2 className="mt-3 text-3xl font-bold">Featured Articles</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredBlogs.slice(0, 3).map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                onRead={setSelectedBlog}
                onBookmark={toggleBookmark}
                isBookmarked={bookmarkedBlogs.includes(blog.id)}
              />
            ))}
          </div>
        </section>
      )}

      {/* ================= ALL ARTICLES ================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Explore Articles</h2>

          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Browse articles by topic or search for a specific concept.
          </p>
        </div>

        {/* Search and Sort Controls */}

        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search articles, topics or technologies..."
              aria-label="Search blog articles"
              className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {/* Saved Articles Toggle */}

            <button
              type="button"
              onClick={() => setShowBookmarked((previous) => !previous)}
              aria-pressed={showBookmarked}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium transition ${
                showBookmarked
                  ? "bg-indigo-600 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              <Bookmark size={17} />
              Saved ({totalBookmarks})
            </button>

            {/* Sort Dropdown */}

            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value)}
              aria-label="Sort blog articles"
              className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
            >
              <option value="newest">Newest First</option>

              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Category Filters */}

        <div className="mb-6 flex flex-wrap gap-3">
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
          className="mb-8 text-sm text-slate-500 dark:text-slate-400"
        >
          Showing {filteredBlogs.length} of {blogs.length} articles
        </p>

        {/* Blog Cards */}

        {filteredBlogs.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                onRead={setSelectedBlog}
                onBookmark={toggleBookmark}
                isBookmarked={bookmarkedBlogs.includes(blog.id)}
              />
            ))}
          </div>
        ) : (
          /* ================= EMPTY STATE ================= */

          <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-20 text-center dark:border-slate-700">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/10">
              {showBookmarked ? (
                <Bookmark
                  size={35}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              ) : (
                <BookOpen
                  size={35}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              )}
            </div>

            <h3 className="text-2xl font-bold">
              {showBookmarked
                ? "No Saved Articles"
                : blogs.length === 0
                  ? "Articles Coming Soon"
                  : "No Articles Found"}
            </h3>

            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-slate-600 dark:text-slate-400">
              {showBookmarked
                ? "Bookmark your favorite articles to read them later."
                : blogs.length === 0
                  ? "Technical articles, programming tutorials and engineering insights will be published here as this portfolio grows."
                  : "Try searching for another topic or selecting a different category."}
            </p>

            {(searchQuery || activeCategory !== "All" || showBookmarked) && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </section>

      {/* ================= BLOG CATEGORIES ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-20 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Knowledge Hub
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Topics I Explore
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
              Technical domains and engineering concepts that I intend to
              explore and share through articles.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {blogCategories.map((category, index) => {
              const Icon = category.icon;

              const articleCount = blogs.filter(
                (blog) => blog.category === category.name,
              ).length;

              return (
                <motion.button
                  key={category.name}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                  }}
                  whileHover={{ y: -5 }}
                  onClick={() => {
                    setActiveCategory(category.name);
                    setSearchQuery("");
                    setShowBookmarked(false);

                    document
                      .getElementById("planned-articles")
                      ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                  }}
                  className="rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-indigo-500 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-indigo-100 p-3 dark:bg-indigo-500/10">
                    <Icon
                      size={28}
                      className="text-indigo-600 dark:text-indigo-400"
                    />
                  </div>

                  <h3 className="text-lg font-bold">{category.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {articleCount} Articles
                    </span>

                    <ArrowRight
                      size={18}
                      className="text-indigo-600 dark:text-indigo-400"
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PLANNED ARTICLES ================= */}

      <section
        id="planned-articles"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20"
      >
        <div className="mb-12 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-100 dark:bg-indigo-500/10">
            <PenLine
              size={30}
              className="text-indigo-600 dark:text-indigo-400"
            />
          </div>

          <h2 className="text-3xl font-bold md:text-4xl">Planned Articles</h2>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-400">
            Topics I plan to cover in future technical articles.
          </p>

          {activeCategory !== "All" && (
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className="mt-5 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
            >
              Show All Planned Topics
            </button>
          )}
        </div>

        {filteredPlannedTopics.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPlannedTopics.map((topic, index) => {
              const Icon = categoryIconMap[topic.category] || BookOpen;

              return (
                <motion.article
                  key={topic.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="rounded-lg bg-indigo-100 p-3 dark:bg-indigo-500/10">
                      <Icon
                        size={24}
                        className="text-indigo-600 dark:text-indigo-400"
                      />
                    </div>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      Planned
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                    {topic.category}
                  </p>

                  <h3 className="mt-3 text-lg font-bold">{topic.title}</h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {topic.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center dark:border-slate-700">
            <p className="text-slate-500 dark:text-slate-400">
              No planned articles in this category yet.
            </p>
          </div>
        )}
      </section>

      {/* ================= AUTHOR SECTION ================= */}

      <section className="border-y border-slate-200 bg-slate-50 py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col items-center gap-8 rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900 md:flex-row md:p-10">
            <img
              src="/images/Satya_Prakash_Singh_Profile.jpg"
              alt="Satya Prakash Singh"
              loading="lazy"
              className="h-32 w-32 shrink-0 rounded-full border-4 border-indigo-500 object-cover"
            />

            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                About the Author
              </p>

              <h2 className="mt-3 text-2xl font-bold">Satya Prakash Singh</h2>

              <p className="mt-2 font-medium text-slate-600 dark:text-slate-300">
                Software Developer | Cloud & AI Enthusiast
              </p>

              <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">
                I am passionate about software engineering, cloud
                infrastructure, artificial intelligence and problem-solving.
                Through this blog, I aim to document my learning experiences and
                share technical knowledge with fellow developers.
              </p>

              <Link
                to="/about"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400"
              >
                More About Me
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT CTA ================= */}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-2xl bg-indigo-600 px-6 py-14 text-center text-white">
          <Mail size={40} className="mx-auto mb-5" />

          <h2 className="text-3xl font-bold md:text-4xl">
            Have a Topic Suggestion?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-indigo-100">
            Have an interesting technical topic, question or idea that you would
            like me to explore? Feel free to reach out.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-indigo-600 transition hover:bg-indigo-50"
          >
            Suggest a Topic
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ================= BLOG READER MODAL ================= */}

      <AnimatePresence>
        {selectedBlog && (
          <BlogReader
            blog={selectedBlog}
            onClose={() => setSelectedBlog(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Blogs;

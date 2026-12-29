import { Routes, Route } from "react-router-dom";

// Layout
import MainLayout from "./layouts/MainLayout";

// Pages
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import ProjectDetails from "./pages/ProjectDetails.jsx";
import Journey from "./pages/Journey.jsx";
import Achievements from "./pages/Achievements.jsx";
import Blogs from "./pages/Blogs.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Home */}
        <Route index element={<Home />} />

        {/* About and Skills */}
        <Route path="about" element={<About />} />
        <Route path="skills" element={<Skills />} />

        {/* Projects */}
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetails />} />

        {/* Professional Journey */}
        <Route path="journey" element={<Journey />} />

        {/* Achievements and Certifications */}
        <Route path="achievements" element={<Achievements />} />

        {/* Blogs */}
        <Route path="blogs" element={<Blogs />} />

        {/* Contact */}
        <Route path="contact" element={<Contact />} />

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default App;

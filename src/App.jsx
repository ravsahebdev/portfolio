import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ProjectsPage from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);

      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({
            behavior: "smooth",
          });
        });

        return;
      }
    }

    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  return (
    <div className="app">
      <ScrollManager />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/projects" element={<ProjectsPage />} />

        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>

      <Footer />
    </div>
  );
}

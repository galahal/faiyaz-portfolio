import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Notes from "./components/Notes";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Contact from "./components/Contact";
import Stats from "./components/Stats";
import useTracker from "./hooks/useTracker";

export default function App({ dark, setDark }) {
  // Fire visitor tracking on every page navigation
  useTracker();

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-slate-950 text-gray-900 dark:text-white transition-colors duration-300">
        <Navbar dark={dark} setDark={setDark} />
        <main>
          <Routes>
            <Route path="/"         element={<Hero />} />
            <Route path="/notes/:slug?" element={<Notes />} />
            <Route path="/about" element={<Navigate to="/" replace />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/research" element={<Research />} />
            <Route path="/blogs" element={<Navigate to="/research" replace />} />
            <Route path="/contact"  element={<Contact />} />
            <Route path="/stats"    element={<Stats />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  );
}


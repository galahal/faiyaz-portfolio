import { Link } from "react-router-dom";

export default function Footer() {
  return <footer className="academic-footer">
    <span>© {new Date().getFullYear()} Faiyaz Morshed Khan</span>
    <nav aria-label="Footer">
      <Link to="/research">Research</Link>
      <Link to="/projects">Projects</Link>
      <Link to="/notes">Field notes</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  </footer>
}

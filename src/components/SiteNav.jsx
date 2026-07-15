import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEscape(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link className="brand" to="/">
          My Projects
        </Link>
        <div className="menu" ref={dropdownRef}>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label="Toggle navigation menu"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((prev) => !prev);
            }}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
          {open && (
            <nav id="nav-menu" className="menu-dropdown">
              <Link to="/" onClick={() => setOpen(false)}>
                Home
              </Link>
              <span className="menu-divider">Projects</span>
              {projects.map((project) => (
                <Link key={project.slug} to={`/projects/${project.slug}`} onClick={() => setOpen(false)}>
                  {project.name}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

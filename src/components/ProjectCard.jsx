import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link className="card" to={`/projects/${project.slug}`}>
      <div className="card-thumb">
        {project.thumbnail ? (
          <img src={project.thumbnail} alt={`${project.name} thumbnail`} />
        ) : (
          <span className="thumb-placeholder">{project.name.slice(0, 2).toUpperCase()}</span>
        )}
      </div>
      <div className="card-body">
        <div className="card-top">
          <h3>{project.name}</h3>
          <span className="status-badge" data-status={project.status}>
            {project.status}
          </span>
        </div>
        <p>{project.description}</p>
      </div>
    </Link>
  );
}

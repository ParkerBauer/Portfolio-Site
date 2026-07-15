import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import { getProjectBySlug, isLive } from "../data/projects";
import { DEMO_REGISTRY } from "../components/demos/registry";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (project) document.title = `${project.name} — Parker Bauer`;
  }, [project]);

  if (!project) {
    return (
      <section className="section detail">
        <Link className="back-link" to="/">
          &larr; Back to projects
        </Link>
        <h1>Project not found</h1>
      </section>
    );
  }

  const live = isLive(project);
  const InteractiveDemo = project.demo?.interactiveSlug
    ? DEMO_REGISTRY[project.demo.interactiveSlug]
    : null;

  return (
    <section className="section detail">
      <Link className="back-link" to="/">
        &larr; Back to projects
      </Link>

      <div className="detail-header">
        <h1>{project.name}</h1>
        <span className="status-badge" data-status={project.status}>
          {project.status}
        </span>
      </div>

      <div className="cta-slot">
        {project.type === "website" ? (
          live ? (
            <a className="btn btn--live" href={project.liveUrl ?? "#"}>
              Visit Live Site →
            </a>
          ) : (
            <span className="btn btn--disabled" aria-disabled="true">
              Coming Soon
            </span>
          )
        ) : project.demo?.demoVideoUrl ? (
          <video
            className="demo-video"
            src={project.demo.demoVideoUrl}
            poster={project.demo.demoVideoPoster ?? undefined}
            controls
          />
        ) : InteractiveDemo ? (
          <InteractiveDemo />
        ) : project.demo?.codeSnippet ? (
          <CodeBlock language={project.demo.codeSnippet.language} code={project.demo.codeSnippet.code} />
        ) : (
          <span className="btn btn--disabled" aria-disabled="true">
            Demo coming soon
          </span>
        )}
      </div>

      {project.repoUrl && (
        <a className="repo-link" href={project.repoUrl}>
          View on GitHub →
        </a>
      )}

      <p className="summary">{project.summary}</p>

      {project.media.length > 0 && (
        <div className="gallery">
          {project.media.map((item, i) =>
            item.kind === "video" ? (
              <video key={i} src={item.src} poster={item.poster ?? undefined} controls />
            ) : (
              <img key={i} src={item.src} alt={item.alt} loading="lazy" />
            )
          )}
        </div>
      )}
    </section>
  );
}

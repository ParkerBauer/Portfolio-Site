import { useEffect } from "react";
import ProjectCard from "../components/ProjectCard";
import HostingDiagram from "../components/HostingDiagram";
import { projects } from "../data/projects";

export default function Home() {
  useEffect(() => {
    document.title = "Parker Bauer";
  }, []);

  return (
    <>
      <section className="section bio">
        <h1 className="name">Parker Bauer</h1>
        <p className="eyebrow">About Me</p>
        <p>
          I'm a computer science student at Michigan Technological University in
          Houghton, MI. My coursework runs from algorithms and computer
          architecture to database-backed web development, with a philosophy of
          tech class thrown in to keep me honest about why we build things, not
          just how.
        </p>
        <p>
          Recently I built a gaming PC from scratch — picked the parts, assembled
          it, the whole thing. The laptop it replaced didn't get retired; it's now
          a home server running my personal projects, including this site. Most
          of what I know about deployment and infrastructure comes from keeping
          that machine online.
        </p>
        <p>
          Outside of class I'm usually PC gaming, most often Minecraft Java
          Edition, where I spend as much time modding with Fabric, WorldEdit,
          Baritone, and Litematica as actually playing. When I'm away from a
          screen, I'm backpacking — recent trips include Badlands National Park
          and the Black Hills National Forest.
        </p>
      </section>

      <section className="section hosting">
        <p className="eyebrow">How This Site Is Hosted</p>
        <p>
          A quick note on how this site works: it's self-hosted on a repurposed
          laptop sitting at home — the one my new gaming PC put out of a job.
          Traffic comes in through a Cloudflare Tunnel, so nothing is
          port-forwarded or exposed on the router, and Caddy handles reverse
          proxying to this site and its sibling projects. There's a Postgres
          instance on the same network for projects that need a database, though
          this one doesn't — what you're reading is fully static.
        </p>
        <HostingDiagram />
      </section>

      <section className="section projects">
        <p className="eyebrow">Projects</p>
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const preview = projects.slice(0, 4);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow eyebrow--accent">SELECTED WORK</p>

            <h2 className="section__title section__title--sm">
              A selection of my work
            </h2>

            <p className="section__desc">
              A selection of projects I’ve built to solve real problems and
              explore modern web development.
            </p>
          </div>

          <Link to="/projects" className="link-arrow hide-mobile">
            View All Projects <ArrowRight size={15} />
          </Link>
        </div>

        <div className="projects-grid">
          {preview.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

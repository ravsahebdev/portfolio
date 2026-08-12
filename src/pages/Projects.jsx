import { useRef, useState } from 'react';
import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { useScrollReveal, reveal } from '../hooks/useScrollReveal';

const categories = ['All', 'Web Apps', 'UI / Frontend', 'Full Stack'];

export default function ProjectsPage() {
  const root = useRef(null);
  const [active, setActive] = useState('All');

  const filtered =
    active === 'All'
      ? projects
      : projects.filter((project) => project.category === active);

  useScrollReveal(
    root,
    () => {
      reveal(
        '.project-card',
        { from: { y: 30 }, to: { y: 0 } },
        { stagger: 0.06 }
      );
    },
    [active]
  );

  return (
    <div ref={root}>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--accent">SELECTED WORK</p>

          <h1 className="page-hero__title">
            Projects built to{' '}
            <span className="gradient-text">
              solve real problems
            </span>
          </h1>

          <p className="page-hero__desc">
            A selection of projects I’ve built to solve real problems
            and explore modern web development.
          </p>
        </div>
      </section>

      <section className="section projects-page">
        <div className="container">
          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-tab ${
                  active === category ? 'is-active' : ''
                }`}
                onClick={() => setActive(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
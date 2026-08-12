import { useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Code2 } from 'lucide-react';
import projects, { getProjectBySlug } from '../data/projects';
import { useScrollReveal, reveal } from '../hooks/useScrollReveal';

export default function ProjectDetail() {
  const { slug } = useParams();
  const root = useRef(null);
  const project = getProjectBySlug(slug);

  const index = projects.findIndex((p) => p.slug === slug);
  const next = index >= 0 ? projects[(index + 1) % projects.length] : null;

  useScrollReveal(
    root,
    () => {
      reveal(
        '.detail-block',
        { from: { y: 24 }, to: { y: 0 } },
        { stagger: 0.08 }
      );

      reveal(
        '.result-card',
        { from: { y: 20 }, to: { y: 0 } },
        { stagger: 0.08 }
      );
    },
    [slug]
  );

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <div ref={root}>
      <section className="page-hero page-hero--detail">
        <div className="container">
          <Link to="/projects" className="link-arrow link-arrow--back">
            <ArrowLeft size={15} /> Back to all projects
          </Link>

          <p className="eyebrow eyebrow--accent">
            {project.tag} &middot; {project.year}
          </p>

          <h1 className="page-hero__title">{project.title}</h1>

          <p className="page-hero__desc">
            {project.desc}
          </p>

          <div className="detail-meta">
            <div>
              <p className="detail-meta__label">Role</p>
              <p className="detail-meta__value">{project.role}</p>
            </div>

            <div>
              <p className="detail-meta__label">Stack</p>
              <p className="detail-meta__value">
                {project.stack.join(', ')}
              </p>
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="detail-meta__links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--gradient btn--sm"
                  >
                    Live Site <ExternalLink size={14} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--outline btn--sm"
                  >
                    <Code2 size={14} /> Code
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Project Image */}
      <div className="detail-cover">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
        />
      </div>

      <section className="section detail-body">
        <div className="container detail-grid">
          <div className="detail-block">
            <h2 className="detail-block__title">Overview</h2>
            <p className="detail-block__text">
              {project.overview}
            </p>
          </div>

          <div className="detail-block">
            <h2 className="detail-block__title">The Problem</h2>
            <p className="detail-block__text">
              {project.problem}
            </p>
          </div>

          <div className="detail-block">
            <h2 className="detail-block__title">The Solution</h2>
            <p className="detail-block__text">
              {project.solution}
            </p>
          </div>

          <div className="detail-block">
            <h2 className="detail-block__title">Key Features</h2>

            <ul className="detail-list">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section results-section">
        <div className="container">
          <p className="eyebrow eyebrow--accent">OUTCOME</p>

          <h2 className="section__title section__title--sm">
            Results that mattered
          </h2>

          <div className="results-grid">
            {project.results.map((r) => (
              <div key={r.label} className="result-card">
                <p className="result-card__value gradient-text">
                  {r.value}
                </p>

                <p className="result-card__label">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {next && (
        <section className="next-project">
          <div className="container">
            <Link
              to={`/projects/${next.slug}`}
              className="next-project__link"
            >
              <div>
                <p className="next-project__label">
                  Next Project
                </p>

                <p className="next-project__title">
                  {next.title}
                </p>
              </div>

              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="project-card">
      <div className="project-card__thumb">
        <img src={project.image} alt={project.title} />

        <span className="project-card__ext">
          <ExternalLink size={14} />
        </span>
      </div>

      <div className="project-card__body">
        <p className="project-card__tag">{project.tag}</p>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.desc}</p>
        <p className="project-card__stack">{project.stack.join(', ')}</p>
      </div>
    </Link>
  );
}
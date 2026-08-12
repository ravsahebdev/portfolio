import {
  Code2,
  Atom,
  Route,
  Wind,
  GitBranch,
  Zap,
  CloudSun,
} from 'lucide-react';

const skills = [
  { icon: Code2, name: 'HTML5', level: 'Strong' },
  { icon: Code2, name: 'CSS3', level: 'Strong' },
  { icon: Code2, name: 'JavaScript', level: 'Strong' },
  { icon: Atom, name: 'React', level: 'Strong' },
  { icon: Route, name: 'React Router', level: 'Comfortable' },
  { icon: Wind, name: 'Tailwind CSS', level: 'Comfortable' },
  { icon: GitBranch, name: 'Git / GitHub', level: 'Comfortable' },
  { icon: Zap, name: 'Vite', level: 'Comfortable' },
  { icon: CloudSun, name: 'REST API / API Integration', level: 'Comfortable' },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <p className="eyebrow eyebrow--accent">MY EXPERTISE</p>

        <h2 className="section__title section__title--sm">
          Technologies &amp; Tools
        </h2>

        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.name} className="skill-card">
              <s.icon size={22} className="icon--purple" />
              <p className="skill-card__name">{s.name}</p>
              <p className="skill-card__level">{s.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
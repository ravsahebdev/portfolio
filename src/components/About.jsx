import {
  Code2,
  Puzzle,
  Layers3,
  GraduationCap,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const items = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Building responsive and interactive interfaces with React.",
    active: true,
  },
  {
    icon: Puzzle,
    title: "Problem Solving",
    desc: "Breaking complex requirements into practical solutions.",
  },
  {
    icon: Layers3,
    title: "Clean Architecture",
    desc: "Reusable components and maintainable code structure.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    desc: "Exploring modern tools, patterns, and full-stack development.",
  },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about-left">
          <p className="eyebrow eyebrow--accent">ABOUT ME</p>

          <h2 className="section__title">
            I turn ideas into <span className="gradient-text">modern</span>
            <br />
            web experiences.
          </h2>

          <p className="about__p">
            My journey into web development started with curiosity about how
            websites actually work. What began with JavaScript and frontend
            fundamentals gradually turned into building real interfaces with
            React, routing, APIs, and modern development tools.
          </p>

          <p className="about__p">
            Along the way, I’ve focused on understanding not just how to write
            code, but how different pieces of a web application work together.
            Today, I’m focused on building responsive, interactive, and
            maintainable web experiences while continuing to grow toward
            full-stack development.
          </p>

          <p className="about__p">
            I approach every project as an opportunity to solve a real problem,
            improve my engineering skills, and build something I can stand
            behind.
          </p>

          <div className="about__philosophy">
            <p className="eyebrow eyebrow--accent">MY APPROACH</p>

            <p className="about__p">
              I believe good development starts with understanding the problem
              before writing the code. I focus on building simple, maintainable
              solutions with clean structure, thoughtful UI, and predictable
              behavior.
            </p>

            <p className="about__p">
              Rather than chasing trends, I prefer understanding why something
              works, choosing the right approach, and continuously improving the
              implementation.
            </p>
          </div>

          <div className="about__signature-row">
            <div>
              <p className="signature">
                “I don’t just want to make things work — I want to understand
                why they work.”
              </p>

              <p className="signature-author">— Ravsaheb Ashok Vagre</p>

              {/* Add your handwritten signature image here later */}
            </div>

            <button className="btn btn--outline btn--sm">
              Know More About Me <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="about-right">
          {items.map((it) => (
            <div
              key={it.title}
              className={`feature-row ${
                it.active ? "feature-row--active" : ""
              }`}
            >
              <div className="feature-row__left">
                <div
                  className={`feature-row__icon ${
                    it.active ? "feature-row__icon--gradient" : ""
                  }`}
                >
                  <it.icon size={18} />
                </div>

                <div>
                  <p className="feature-row__title">{it.title}</p>
                  <p className="feature-row__desc">{it.desc}</p>
                </div>
              </div>

              {it.active ? (
                <div className="feature-row__badge feature-row__badge--gradient">
                  <ChevronRight size={16} />
                </div>
              ) : (
                <span className="feature-row__dot" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
